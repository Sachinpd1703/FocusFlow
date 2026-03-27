import { useMutation, useQueryClient } from "@tanstack/react-query";

interface DeleteTaskVariables {
  taskId: string;
  spaceId: string;
}

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, DeleteTaskVariables>({
    mutationFn: async ({ taskId }) => {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete task");
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["tasks", "global"] });
      queryClient.invalidateQueries({ queryKey: ["tasks", variables.spaceId] });
    },
  });
};
