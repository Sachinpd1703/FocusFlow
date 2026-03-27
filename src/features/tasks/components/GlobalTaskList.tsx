"use client";

import { useGlobalTasks, GlobalTask } from "@/features/tasks/api/useGlobalTasks";
import { useUpdateTask } from "@/features/tasks/api/useUpdateTask";
import { format, isPast, isToday } from "date-fns";
import { CheckCircle2, Circle, AlertCircle, Calendar, Tag, Briefcase, BookOpen, Check } from "lucide-react";
import { useState } from "react";

export function GlobalTaskList({ filter }: { filter: "TODAY" | "ALL_ACTIVE" }) {
  const [showCompleted, setShowCompleted] = useState(filter === "TODAY");
  const { data: tasks, isLoading, error } = useGlobalTasks(filter, showCompleted);
  const { mutate: updateTask } = useUpdateTask();
  const [optimisticStatuses, setOptimisticStatuses] = useState<Record<string, string>>({});

  const handleToggleStatus = (task: GlobalTask) => {
    const currentStatus = optimisticStatuses[task.id] || task.status;
    const newStatus = currentStatus === "DONE" ? "TODO" : "DONE";

    // Optimistic update
    setOptimisticStatuses(prev => ({ ...prev, [task.id]: newStatus }));

    // Async Update
    updateTask({
      taskId: task.id,
      spaceId: task.spaceId,
      data: { status: newStatus },
    });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3 w-full max-w-3xl mx-auto mt-6">
         {[1,2,3].map(i => (
           <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse"></div>
         ))}
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 p-4 bg-red-50 rounded-lg">Failed to load tasks.</div>;
  }

  // Filter tasks based on optimistic state if we are hiding completed tasks
  const visibleTasks = tasks?.filter(t => {
    const status = optimisticStatuses[t.id] || t.status;
    if (!showCompleted && status === "DONE") return false;
    return true;
  }) || [];

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-3 py-6 px-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-800">
          {filter === "TODAY" ? "My Day" : "All Tasks"}
        </h1>
        
        {/* Filter Toggle */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600 font-medium cursor-pointer flex items-center gap-2">
            <input 
              type="checkbox" 
              checked={showCompleted}
              onChange={(e) => setShowCompleted(e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            Show Completed
          </label>
        </div>
      </div>
      
      {visibleTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center h-[40vh] bg-white rounded-xl border border-gray-100 shadow-sm mt-4">
          <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
             <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-800">All caught up for {filter === "TODAY" ? "today" : "now"}! 🎉</h3>
          <p className="text-gray-500 mt-2">Enjoy your free time or add new tasks to stay productive.</p>
        </div>
      ) : (
        visibleTasks.map((task) => {
          const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate));
          const SpaceIcon = task.space.type === "ACADEMIC" ? BookOpen : Briefcase;
          const status = optimisticStatuses[task.id] || task.status;
          const isDone = status === "DONE";

          return (
            <div 
              key={task.id} 
              className={`
                group flex items-center gap-4 p-4 rounded-xl border transition-all duration-200
                ${isDone ? 'bg-gray-50 border-gray-100 opacity-75' : 'bg-white border-gray-100 shadow-sm hover:shadow-md'}
                ${isOverdue && !isDone ? 'border-red-100 bg-red-50/10' : ''}
              `}
            >
              {/* Checkbox */}
              <button 
                onClick={() => handleToggleStatus(task)}
                className={`transition-colors shrink-0 flex items-center justify-center w-6 h-6 rounded-full border ${isDone ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 text-transparent hover:border-green-500 hover:text-green-500'}`}
                aria-label={isDone ? "Mark task as todo" : "Mark task as done"}
              >
                {isDone ? <Check className="w-4 h-4" /> : <Circle className="w-full h-full" />}
              </button>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`font-semibold text-base truncate ${isDone ? 'italic line-through text-gray-400' : isOverdue ? 'text-red-700' : 'text-gray-800'}`}>
                    {task.title}
                  </span>
                
                {/* Priority Badge */}
                {task.priority !== "MEDIUM" && (
                   <span className={`
                     text-[10px] uppercase font-bold px-2 py-0.5 rounded-full shrink-0
                     ${task.priority === "HIGH" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}
                   `}>
                     {task.priority}
                   </span>
                )}
              </div>

              {/* Meta information row */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                
                {/* Space Pill */}
                <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md">
                  <SpaceIcon className="w-3 h-3 text-gray-500" />
                  <span className="font-medium">{task.space.name}</span>
                </div>

                {/* Subject Pill (If applicable) */}
                {task.subject && (
                   <div className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                     <Tag className="w-3 h-3" />
                     <span>{task.subject.name}</span>
                   </div>
                )}

                {/* Due Date */}
                {task.dueDate && (
                  <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-600 font-medium' : ''}`}>
                    {isOverdue ? <AlertCircle className="w-3 h-3" /> : <Calendar className="w-3 h-3" />}
                    <span>{format(new Date(task.dueDate), "MMM d, h:mm a")}</span>
                    {isToday(new Date(task.dueDate)) && (
                      <span className="ml-1 text-orange-500 font-medium">(Today)</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
        })
      )}
    </div>
  );
}
