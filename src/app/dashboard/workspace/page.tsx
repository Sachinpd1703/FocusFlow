// src/app/dashboard/workspace/page.tsx
import DriveInitGuard from "@/features/workspace/components/DriveInitGuard";
import WorkspaceManager from "@/features/workspace/components/WorkspaceManager";
import { Sparkles, Layers, BookOpen } from "lucide-react";

export const metadata = {
  title: "Workspace & Syllabus | FocusFlow",
  description: "Manage your spaces, subjects, and chapters",
};

export default function WorkspacePage() {
  return (
    <DriveInitGuard>
      <div className="h-full w-full min-w-0 flex flex-col overflow-hidden bg-[#FAF6F0]">
        <div className="px-6 py-6 sm:px-8 sm:py-8 border-b border-amber-900/10 bg-[#FFFDF9]/90 backdrop-blur-md">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F5EAD9]/80 border border-amber-900/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#8C5217] mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C07E2B]" />
            <span>Syllabus & Module Manager</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#241C14] sm:text-4xl">
            Workspace <span className="bg-gradient-to-r from-[#D99A43] via-[#A26825] to-[#754415] bg-clip-text text-transparent">& Syllabus</span>
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-[#8C5217]/80 mt-1.5 max-w-2xl leading-relaxed">
            Organize your academic journey. Create spaces, subjects, and study chapters to keep your notes structured.
          </p>
        </div>

        {/* Main Client Component */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <WorkspaceManager />
        </div>
      </div>
    </DriveInitGuard>
  );
}