import { useQuery } from "@tanstack/react-query";
import { Task, Space, Subject } from "@prisma/client";
import { startOfDay, endOfDay } from "date-fns";

export type GlobalTask = Task & {
  space: Pick<Space, "name" | "type">;
  subject: Pick<Subject, "name"> | null;
};

export const useGlobalTasks = (
  filter: "TODAY" | "ALL_ACTIVE" = "ALL_ACTIVE",
  showCompleted: boolean = false
) => {
  return useQuery<GlobalTask[]>({
    queryKey: ["tasks", "global", filter, showCompleted],
    queryFn: async () => {
      const url = new URL("/api/tasks/global", window.location.origin);
      url.searchParams.append("filter", filter);
      if (showCompleted) {
        url.searchParams.append("showCompleted", "true");
      }

      if (filter === "TODAY") {
        const now = new Date();
        url.searchParams.append("localStartDate", startOfDay(now).toISOString());
        url.searchParams.append("localEndDate", endOfDay(now).toISOString());
      }

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch global tasks");
      return res.json();
    },
  });
};
