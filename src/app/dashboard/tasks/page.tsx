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
      <div className="flex h-full w-full flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,#fffdf8_0%,#fff5ea_100%)] shadow-[0_30px_80px_-48px_rgba(47,36,24,0.7)] lg:flex-row">
        <TasksSidebar />
        <TasksView />
      </div>
    </DriveInitGuard>
  );
}
