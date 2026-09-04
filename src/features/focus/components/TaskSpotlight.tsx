"use client"

import { Target, CheckCircle2, ChevronDown, Sparkles } from "lucide-react"
import { useGlobalTasks, useUpdateTask } from "@/features/tasks/api"
import { TaskWithContext } from "@/features/tasks/types"

interface Props {
  selectedTaskId: string | undefined
  setSelectedTaskId: (taskId: string | undefined) => void
}

export default function TaskSpotlight({
  selectedTaskId,
  setSelectedTaskId,
}: Props) {
  const { data: tasks = [] } = useGlobalTasks("ALL_ACTIVE", true)
  const { mutate: updateTask } = useUpdateTask()

  const openTasks = tasks.filter((t) => t.status !== "DONE")
  const selectedTask = openTasks.find((t) => t.id === selectedTaskId)

  const handleMarkDone = (task: TaskWithContext) => {
    updateTask({
      taskId: task.id,
      data: { status: "DONE" },
      spaceId: task.spaceId,
    })
    setSelectedTaskId(undefined)
  }

  return (
    <div className="w-full max-w-lg mx-auto bg-[#FAF6F0] border border-amber-900/10 rounded-3xl p-4 sm:p-5 shadow-xs space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-amber-500/15 flex items-center justify-center">
            <Target className="w-4 h-4 text-[#D99A43]" />
          </div>
          <span className="text-xs font-extrabold text-[#241C14] uppercase tracking-wider">
            Focus Task Spotlight
          </span>
        </div>

        {selectedTask && (
          <button
            onClick={() => setSelectedTaskId(undefined)}
            className="text-[11px] font-bold text-[#8C5217] hover:underline"
          >
            Change Task
          </button>
        )}
      </div>

      {/* Task Selector Dropdown or Active Display */}
      {selectedTask ? (
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5EAD9]/60 border border-amber-900/10 gap-3">
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-[#241C14] truncate">
                {selectedTask.title}
              </span>
              {selectedTask.priority === "HIGH" && (
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-500/15 text-rose-700">
                  HIGH
                </span>
              )}
            </div>
            {selectedTask.space && (
              <span className="text-[11px] font-semibold text-[#8C5217]/75 block truncate">
                Space: {selectedTask.space.name}
              </span>
            )}
          </div>

          <button
            onClick={() => handleMarkDone(selectedTask)}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 shrink-0"
          >
            <CheckCircle2 className="w-4 h-4" /> Mark Done
          </button>
        </div>
      ) : (
        <div className="relative">
          <select
            value={selectedTaskId || ""}
            onChange={(e) => setSelectedTaskId(e.target.value || undefined)}
            className="w-full bg-[#F5EAD9]/60 border border-amber-900/15 rounded-2xl px-4 py-3 text-xs font-bold text-[#241C14] focus:outline-none cursor-pointer appearance-none pr-8"
          >
            <option value="">-- Select a task to focus on --</option>
            {openTasks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.priority === "HIGH" ? "🔴 " : "🟡 "} {t.title} ({t.space?.name || "Workspace"})
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#8C5217] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      )}
    </div>
  )
}
