"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { TaskBoard } from "@/features/tasks/components/TaskBoard";
import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries";
import { useRouter } from "next/navigation";

function TasksViewContent() {
  const searchParams = useSearchParams();
  const spaceId = searchParams.get("spaceId");
  const subjectId = searchParams.get("subjectId") || undefined;
  
  const { data: workspace, isLoading } = useWorkspace();
  const router = useRouter();

  // If there's no spaceId in the URL, optionally redirect to the first space
  useEffect(() => {
    if (!isLoading && workspace && workspace.length > 0 && !spaceId) {
      router.replace(`/dashboard/tasks?spaceId=${workspace[0].id}`);
    }
  }, [isLoading, workspace, spaceId, router]);

  if (isLoading || (!spaceId && workspace && workspace.length > 0)) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading tasks...</div>
      </div>
    );
  }

  if (!spaceId) {
    return (
      <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl">📋</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No Workspace Selected</h3>
        <p className="text-gray-500 max-w-sm">
          Please select a space or subject from the sidebar to view and manage its tasks.
        </p>
      </div>
    );
  }

  const activeSpace = workspace?.find(s => s.id === spaceId);
  const activeSubject = activeSpace?.subjects.find(s => s.id === subjectId);
  
  const title = activeSubject ? activeSubject.name : activeSpace?.name || "Tasks";
  const subtitle = activeSubject ? `Tasks for ${activeSubject.name} in ${activeSpace?.name}` : `All tasks in ${activeSpace?.name}`;

  return (
    <div className="flex-1 flex flex-col h-full bg-white overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-100 shrink-0">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
      </div>
      
      <div className="flex-1 overflow-hidden p-8">
        <TaskBoard spaceId={spaceId} subjectId={subjectId} />
      </div>
    </div>
  );
}

export default function TasksView() {
  return (
    <Suspense fallback={<div className="flex-1 p-8 animate-pulse bg-white">Loading...</div>}>
      <TasksViewContent />
    </Suspense>
  );
}
