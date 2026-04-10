import { useQuery } from "@tanstack/react-query";
import { Task, Space, Subject } from "@prisma/client";
import { addDays, endOfDay, startOfDay } from "date-fns";

export type GlobalTask = Task & {
  space: Pick<Space, "id" | "name" | "type">;
  subject: Pick<Subject, "id" | "name"> | null;
};

export const useGlobalTasks = (
  filter: "TODAY" | "UPCOMING" | "ALL_ACTIVE" = "ALL_ACTIVE",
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

      if (filter === "TODAY" || filter === "UPCOMING") {
        const now = new Date();
        const rangeStart = filter === "TODAY" ? startOfDay(now) : startOfDay(addDays(now, 1));
        const rangeEnd = filter === "TODAY" ? endOfDay(now) : endOfDay(addDays(now, 7));
        url.searchParams.append("localStartDate", rangeStart.toISOString());
        url.searchParams.append("localEndDate", rangeEnd.toISOString());
      }

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch global tasks");
      return res.json();
    },
  });
};
