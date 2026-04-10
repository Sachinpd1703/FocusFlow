import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateTaskInput } from "@/lib/validations/task.schema";
import { Task } from "@prisma/client";

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation<Task, Error, CreateTaskInput>({
    mutationFn: async (data) => {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create task");
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["tasks", "global"] });
      queryClient.invalidateQueries({ queryKey: ["tasks", variables.spaceId] });
    },
  });
};
