"use client";

import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries";
import { useCreateTask, useDeleteTask, useGlobalTasks, useUpdateTask } from "@/features/tasks/api";
import { TaskPlanner } from "./TaskPlanner";

export function GlobalTaskList({ filter }: { filter: "TODAY" | "UPCOMING" | "ALL_ACTIVE" }) {
  const { data: tasks, isLoading, error } = useGlobalTasks(filter, filter === "TODAY");
  const { data: workspace } = useWorkspace();
  const { mutateAsync: createTask } = useCreateTask();
  const { mutateAsync: updateTask } = useUpdateTask();
  const { mutateAsync: deleteTask } = useDeleteTask();

  const title =
    filter === "TODAY" ? "Today" : filter === "UPCOMING" ? "Upcoming" : "All tasks";
  const subtitle =
    filter === "TODAY"
      ? "A focused commitment list for what deserves your attention today."
      : filter === "UPCOMING"
        ? "Look ahead across every space before the week turns reactive."
        : "See the full landscape, then decide what to commit to and what to defer.";

  const initialFilter =
    filter === "TODAY" ? "TODAY" : filter === "UPCOMING" ? "UPCOMING" : "ALL";

  return (
    <TaskPlanner
      title={title}
      subtitle={subtitle}
      tasks={tasks}
      isLoading={isLoading}
      error={error as Error | null}
      workspace={workspace}
      mode="global"
      initialFilter={initialFilter}
      onCreate={(data) => createTask(data)}
      onUpdate={(input) => updateTask(input)}
      onDelete={(input) => deleteTask(input)}
    />
  );
}
