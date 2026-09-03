import DriveInitGuard from "@/features/workspace/components/DriveInitGuard";
import TasksSidebar from "@/features/tasks/components/TasksSidebar";
import TasksView from "@/features/tasks/components/TasksView";

export const metadata = {
  title: "Tasks | FocusFlow",
  description: "Plan tasks with a calm, list-first workflow built for FocusFlow.",
};

export default function TasksPage() {
  return (
    <DriveInitGuard>
      <div className="flex h-full w-full flex-col overflow-y-auto lg:overflow-hidden bg-[#FAF6F0] lg:flex-row">
        <TasksSidebar />
        <div className="flex-1 min-w-0 min-h-0 h-full w-full overflow-y-auto lg:overflow-hidden flex flex-col">
          <TasksView />
        </div>
      </div>
    </DriveInitGuard>
  );
}
