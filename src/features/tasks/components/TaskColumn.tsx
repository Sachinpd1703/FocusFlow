"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Task, TaskStatus } from "@prisma/client";
import { TaskCard } from "./TaskCard";

interface TaskColumnProps {
  status: TaskStatus;
  tasks: Task[];
  children?: React.ReactNode;
}

const statusConfig: Record<TaskStatus, { label: string; color: string }> = {
  TODO: { label: "To Do", color: "bg-zinc-100 dark:bg-zinc-800/50 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700" },
  IN_PROGRESS: { label: "In Progress", color: "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900/50" },
  DONE: { label: "Done", color: "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-900/50" },
};

export function TaskColumn({ status, tasks, children }: TaskColumnProps) {
  const { setNodeRef } = useDroppable({
    id: status,
    data: {
      type: "Column",
      status,
    },
  });

  const config = statusConfig[status];

  return (
    <div className="flex flex-col w-full min-w-[300px] max-w-[350px] shrink-0">
      <div className={`flex items-center justify-between px-4 py-3 rounded-t-xl border-x border-t ${config.color}`}>
        <h3 className="font-semibold text-sm">
          {config.label}
        </h3>
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/50 dark:bg-black/20">
          {tasks.length}
        </span>
      </div>
      
      <div 
        ref={setNodeRef}
        className="flex flex-col gap-3 p-3 flex-1 border-x border-b border-zinc-200 dark:border-zinc-800 rounded-b-xl bg-zinc-50/50 dark:bg-zinc-900/20 h-full min-h-[200px]"
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
        
        {children}
      </div>
    </div>
  );
}
