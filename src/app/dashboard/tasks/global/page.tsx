import DriveInitGuard from "@/features/workspace/components/DriveInitGuard";
import TasksSidebar from "@/features/tasks/components/TasksSidebar";
import { GlobalTaskList } from "@/features/tasks/components/GlobalTaskList";

export const metadata = {
  title: "Global Tasks | FocusFlow",
  description: "See today, upcoming work, and the full task landscape across FocusFlow.",
};

export default async function GlobalTasksPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const resolvedParams = await searchParams;
  const filterParam =
    resolvedParams.filter === "all"
      ? "ALL_ACTIVE"
      : resolvedParams.filter === "upcoming"
        ? "UPCOMING"
        : "TODAY";

  return (
    <DriveInitGuard>
      <div className="flex h-full w-full flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,#fffdf8_0%,#fff5ea_100%)] shadow-[0_30px_80px_-48px_rgba(47,36,24,0.7)] lg:flex-row">
        <TasksSidebar />
        <div className="flex-1 overflow-hidden">
          <GlobalTaskList filter={filterParam} />
        </div>
      </div>
    </DriveInitGuard>
  );
}
