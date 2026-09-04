"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries";
import { useCreateTask, useDeleteTask, useTasks, useUpdateTask } from "@/features/tasks/api";
import { TaskPlanner } from "./TaskPlanner";

function TasksViewContent() {
  const searchParams = useSearchParams();
  const spaceId = searchParams.get("spaceId");
  const subjectId = searchParams.get("subjectId") || undefined;

  const { data: workspace, isLoading: isWorkspaceLoading } = useWorkspace();
  const { data: tasks, isLoading: isTasksLoading, error } = useTasks(spaceId ?? "", subjectId);
  const { mutateAsync: createTask } = useCreateTask();
  const { mutateAsync: updateTask } = useUpdateTask();
  const { mutateAsync: deleteTask } = useDeleteTask();
  const router = useRouter();

  useEffect(() => {
    if (!isWorkspaceLoading && workspace && workspace.length > 0 && !spaceId) {
      router.replace(`/dashboard/tasks?spaceId=${workspace[0].id}`);
    }
  }, [isWorkspaceLoading, workspace, spaceId, router]);

  if (isWorkspaceLoading || (!spaceId && workspace && workspace.length > 0)) {
    return (
      <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((key) => (
          <div key={key} className="h-32 animate-pulse rounded-[1.8rem] bg-[#f2e7d5]" />
        ))}
      </div>
    );
  }

  if (!spaceId) {
    return (
      <div className="flex h-full items-center justify-center px-6 py-10">
        <div className="max-w-md rounded-[2rem] border border-dashed border-[#d7c3a7] bg-[#fff8ef] p-8 text-center">
          <h3 className="text-2xl font-semibold text-[#2f2418]">Choose a space to start planning</h3>
          <p className="mt-3 text-sm leading-6 text-[#7f6447]">
            FocusFlow organises tasks best when they live inside a real area of work. Pick a space or subject from the sidebar and we will open the new planner there.
          </p>
        </div>
      </div>
    );
  }

  const activeSpace = workspace?.find((space) => space.id === spaceId);
  const activeSubject = activeSpace?.subjects.find((subject) => subject.id === subjectId);

  const title = activeSubject ? activeSubject.name : activeSpace?.name ?? "Tasks";
  const subtitle = activeSubject
    ? `Plan the work for ${activeSubject.name} without losing sight of the bigger ${activeSpace?.name} space.`
    : `A calm planning surface for everything happening inside ${activeSpace?.name}.`;

  return (
    <TaskPlanner
      title={title}
      subtitle={subtitle}
      tasks={tasks}
      isLoading={isTasksLoading}
      error={error as Error | null}
      workspace={workspace}
      activeSpaceId={spaceId}
      activeSubjectId={subjectId}
      mode="space"
      onCreate={(data) => createTask(data)}
      onUpdate={(input) => updateTask(input)}
      onDelete={(input) => deleteTask(input)}
    />
  );
}

export default function TasksView() {
  return (
    <div className="flex-1 min-w-0 min-h-0 h-full w-full overflow-y-auto lg:overflow-hidden flex flex-col">
      <Suspense fallback={<div className="h-full w-full animate-pulse bg-[#FAF6F0]" />}>
        <TasksViewContent />
      </Suspense>
    </div>
  );
}
