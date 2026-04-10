import { useQuery } from "@tanstack/react-query";
import { TaskWithContext } from "@/features/tasks/types";

export const useTasks = (spaceId: string, subjectId?: string) => {
  return useQuery<TaskWithContext[]>({
    queryKey: ["tasks", spaceId, subjectId],
    queryFn: async () => {
      const url = new URL("/api/tasks", window.location.origin);
      url.searchParams.append("spaceId", spaceId);
      if (subjectId) url.searchParams.append("subjectId", subjectId);

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch tasks");
      return res.json();
    },
    enabled: !!spaceId,
  });
};
