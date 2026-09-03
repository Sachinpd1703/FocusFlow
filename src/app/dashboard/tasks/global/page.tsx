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
      <div className="flex h-full w-full flex-col overflow-y-auto lg:overflow-hidden bg-[#FAF6F0] lg:flex-row">
        <TasksSidebar />
        <div className="flex-1 min-w-0 min-h-0 h-full w-full overflow-y-auto lg:overflow-hidden flex flex-col">
          <GlobalTaskList filter={filterParam} />
        </div>
      </div>
    </DriveInitGuard>
  );
}
