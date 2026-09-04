"use client"

import { CheckCircle2, AlertTriangle, FileText, Target, Clock } from "lucide-react"
import { AnalyticsSummary } from "../api/useAnalytics"

interface Props {
  summary: AnalyticsSummary
}

export default function StatCards({ summary }: Props) {
  const {
    totalTasks,
    completedTasks,
    inProgressTasks,
    todoTasks,
    completionRate,
    overdueTasksCount,
    dueTodayCount,
    totalNotes,
    organizedNotes,
    totalWordCount,
  } = summary

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
      {/* 1. Completion Rate Card */}
      <div className="rounded-3xl border border-amber-900/10 bg-[#FAF6F0] p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8C5217]/70 truncate">
            Completion Rate
          </span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
            <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D99A43]" />
          </div>
        </div>

        <div className="my-2 sm:my-4 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
          <span className="text-2xl sm:text-4xl font-extrabold text-[#241C14]">
            {completionRate}%
          </span>
          <span className="text-[10px] sm:text-xs font-semibold text-[#8C5217]/80 truncate">
            ({completedTasks}/{totalTasks} done)
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#F5EAD9] h-2 sm:h-2.5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#D99A43] to-[#8C5217] rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {/* 2. Tasks Velocity Card */}
      <div className="rounded-3xl border border-amber-900/10 bg-[#FAF6F0] p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8C5217]/70 truncate">
            Tasks Status
          </span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
          </div>
        </div>

        <div className="my-2 sm:my-3">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#241C14]">{completedTasks}</div>
          <div className="text-[10px] sm:text-xs font-semibold text-[#8C5217]/80">Tasks Completed</div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 pt-2 border-t border-amber-900/10 text-[10px] sm:text-xs">
          <div className="flex items-center gap-1 font-semibold text-amber-700">
            <span className="w-2 h-2 rounded-full bg-amber-500 inline-block shrink-0" />
            {inProgressTasks} Active
          </div>
          <div className="flex items-center gap-1 font-semibold text-slate-600">
            <span className="w-2 h-2 rounded-full bg-slate-400 inline-block shrink-0" />
            {todoTasks} To-Do
          </div>
        </div>
      </div>

      {/* 3. Attention & Overdue Card */}
      <div className="rounded-3xl border border-amber-900/10 bg-[#FAF6F0] p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8C5217]/70 truncate">
            Urgent Items
          </span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-rose-500/10 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-600" />
          </div>
        </div>

        <div className="my-2 sm:my-3">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#241C14]">
            {overdueTasksCount}
          </div>
          <div className="text-[10px] sm:text-xs font-semibold text-rose-700">
            Overdue Tasks
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-amber-900/10 text-[10px] sm:text-xs text-[#8C5217]">
          <span className="font-semibold flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-600 shrink-0" />
            Due Today:
          </span>
          <span className="font-extrabold text-[#241C14]">{dueTodayCount}</span>
        </div>
      </div>

      {/* 4. Notes Productivity Card */}
      <div className="rounded-3xl border border-amber-900/10 bg-[#FAF6F0] p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8C5217]/70 truncate">
            Notes Workspace
          </span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" />
          </div>
        </div>

        <div className="my-2 sm:my-3">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#241C14]">{totalNotes}</div>
          <div className="text-[10px] sm:text-xs font-semibold text-[#8C5217]/80">Notes Created</div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 border-t border-amber-900/10 text-[10px] sm:text-xs text-[#8C5217] gap-0.5">
          <span className="font-semibold">Organized: {organizedNotes}</span>
          <span className="font-semibold">{totalWordCount.toLocaleString()} w</span>
        </div>
      </div>
    </div>
  )
}

