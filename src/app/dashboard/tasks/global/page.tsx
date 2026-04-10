import DriveInitGuard from "@/features/workspace/components/DriveInitGuard";
import TasksSidebar from "@/features/tasks/components/TasksSidebar";
import { GlobalTaskList } from "@/features/tasks/components/GlobalTaskList";

export const metadata = {
  title: "Global Tasks | FocusFlow",
  description: "View all your tasks across all workspaces.",
};

export default async function GlobalTasksPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const resolvedParams = await searchParams;
  const filterParam = resolvedParams.filter === "all" ? "ALL_ACTIVE" : "TODAY";

  return (
    <DriveInitGuard>
      <div className="flex h-full w-full bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <TasksSidebar />
        <div className="flex-1 overflow-y-auto bg-gray-50/30">
          <GlobalTaskList filter={filterParam} />
        </div>
      </div>
    </DriveInitGuard>
  );
}
