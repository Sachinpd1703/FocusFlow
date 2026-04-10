import DriveInitGuard from "@/features/workspace/components/DriveInitGuard";
import TasksSidebar from "@/features/tasks/components/TasksSidebar";
import TasksView from "@/features/tasks/components/TasksView";

export const metadata = {
  title: "Tasks | FocusFlow",
  description: "Manage your academic tasks with our Kanban board",
};

export default function TasksPage() {
  return (
    <DriveInitGuard>
      <div className="flex h-full w-full bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <TasksSidebar />
        <TasksView />
      </div>
    </DriveInitGuard>
  );
}
