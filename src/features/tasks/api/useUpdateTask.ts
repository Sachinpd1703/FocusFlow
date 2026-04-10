import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateTaskInput } from "@/lib/validations/task.schema";
import { Task } from "@prisma/client";

interface UpdateTaskVariables {
  taskId: string;
  spaceId: string;
  data: UpdateTaskInput;
}

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation<Task, Error, UpdateTaskVariables>({
    mutationFn: async ({ taskId, data }) => {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update task");
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["tasks", "global"] });
      queryClient.invalidateQueries({ queryKey: ["tasks", variables.spaceId] });
    },
  });
};
