// src/app/dashboard/workspace/page.tsx
import DriveInitGuard from "@/features/workspace/components/DriveInitGuard";
import WorkspaceManager from "@/features/workspace/components/WorkspaceManager";

export const metadata = {
  title: "Workspace & Syllabus | FocusFlow",
  description: "Manage your spaces, subjects, and chapters",
};

export default function WorkspacePage() {
  return (
    <DriveInitGuard>
      <div className="h-full flex flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 backdrop-blur-md shadow-[0_30px_80px_-48px_rgba(47,36,24,0.7)]">
        <div className="px-8 py-6 border-b border-white/40 bg-white/40 backdrop-blur-sm">
          <h1 className="text-3xl font-bold text-gray-900">Workspace & Syllabus</h1>
          <p className="text-gray-500 mt-2">
            Organize your academic journey. Create subjects and chapters to keep your notes structured.
          </p>
        </div>

        {/* Main Client Component */}
        <div className="flex-1 overflow-y-auto p-8">
          <WorkspaceManager />
        </div>
      </div>
    </DriveInitGuard>
  );
}