import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ReorderTaskInput } from "@/lib/validations/task.schema";
import { Task } from "@prisma/client";

interface ReorderTaskVariables {
  spaceId: string;
  subjectId?: string;
  updates: ReorderTaskInput;
}

export const useReorderTasks = () => {
  const queryClient = useQueryClient();

  return useMutation<Task[], Error, ReorderTaskVariables, { previousTasks?: Task[] }>({
    mutationFn: async ({ updates }) => {
      const res = await fetch("/api/tasks/reorder", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Failed to reorder tasks");
      return res.json();
    },
    onMutate: async (variables) => {
      const exactQueryKey = ["tasks", variables.spaceId, variables.subjectId];

      await queryClient.cancelQueries({ queryKey: exactQueryKey });

      const previousTasks = queryClient.getQueryData<Task[]>(exactQueryKey);

      if (previousTasks) {
        // Deep copy items to avoid mutating current cache state inadvertently while creating next state
        const taskMap = new Map(previousTasks.map(t => [t.id, { ...t }]));
        
        variables.updates.forEach(update => {
          const t = taskMap.get(update.id);
          if (t) {
            t.position = update.position;
            t.status = update.status;
          }
        });

        const newTasks = Array.from(taskMap.values()).sort((a, b) => a.position - b.position);

        queryClient.setQueryData<Task[]>(exactQueryKey, newTasks);
      }

      return { previousTasks };
    },
    onError: (err, variables, context) => {
      const exactQueryKey = ["tasks", variables.spaceId, variables.subjectId];
      if (context?.previousTasks) {
        queryClient.setQueryData(exactQueryKey, context.previousTasks);
      }
    },
    onSettled: (data, err, variables) => {
       const exactQueryKey = ["tasks", variables.spaceId, variables.subjectId];
       queryClient.invalidateQueries({ queryKey: exactQueryKey });
    },
  });
};
