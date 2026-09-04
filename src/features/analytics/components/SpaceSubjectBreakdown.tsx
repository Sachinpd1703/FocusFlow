"use client"

import { Layers, BookOpen, CheckCircle, FileText } from "lucide-react"
import { SpaceBreakdownItem, SubjectBreakdownItem } from "../api/useAnalytics"

interface Props {
  spaceBreakdown: SpaceBreakdownItem[]
  subjectBreakdown: SubjectBreakdownItem[]
}

export default function SpaceSubjectBreakdown({
  spaceBreakdown,
  subjectBreakdown,
}: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* Spaces Performance Card */}
      <div className="rounded-3xl border border-amber-900/10 bg-[#FAF6F0] p-4 sm:p-6 shadow-sm flex flex-col justify-between space-y-4 sm:space-y-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D99A43]" />
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#241C14]">
              Space Allocation
            </h3>
          </div>
          <p className="text-[11px] sm:text-xs text-[#8C5217]/75 font-medium mt-1">
            Task and note counts grouped by active Workspace spaces.
          </p>
        </div>

        <div className="space-y-4">
          {spaceBreakdown.map((space) => {
            const completionPct =
              space.tasksCount > 0
                ? Math.round((space.completedCount / space.tasksCount) * 100)
                : 0

            return (
              <div
                key={space.id}
                className="p-4 rounded-2xl bg-[#F5EAD9]/40 border border-amber-900/10 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-[#241C14]">
                      {space.name}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#8C5217]/10 text-[#8C5217] uppercase">
                      {space.type}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#8C5217]">
                    {completionPct}% Complete
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-[#EADCC9] h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#D99A43] to-[#8C5217] rounded-full transition-all duration-300"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-[#8C5217]/80 font-semibold pt-1">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      {space.completedCount} / {space.tasksCount} Tasks Done
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-blue-600" />
                    <span>{space.notesCount} Notes</span>
                  </div>
                </div>
              </div>
            )
          })}

          {spaceBreakdown.length === 0 && (
            <div className="text-center py-6 text-xs text-[#8C5217]/60 italic">
              No space breakdown data available yet.
            </div>
          )}
        </div>
      </div>

      {/* Subjects Performance Card */}
      <div className="rounded-3xl border border-amber-900/10 bg-[#FAF6F0] p-6 shadow-sm flex flex-col justify-between space-y-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#D99A43]/15 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-[#8C5217]" />
            </div>
            <h3 className="text-lg font-extrabold text-[#241C14]">
              Subject Distribution
            </h3>
          </div>
          <p className="text-xs text-[#8C5217]/75 font-medium mt-1">
            Workload breakdown by registered subjects.
          </p>
        </div>

        <div className="space-y-3">
          {subjectBreakdown.map((subj) => {
            const completionPct =
              subj.tasksCount > 0
                ? Math.round((subj.completedCount / subj.tasksCount) * 100)
                : 0

            return (
              <div
                key={subj.id}
                className="p-3.5 rounded-2xl bg-[#F5EAD9]/40 border border-amber-900/10 flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#241C14] truncate">
                      {subj.name}
                    </span>
                    <span className="text-[11px] font-bold text-[#8C5217]">
                      {completionPct}%
                    </span>
                  </div>

                  <div className="w-full bg-[#EADCC9] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#D99A43] to-[#8C5217] rounded-full transition-all duration-300"
                      style={{ width: `${completionPct}%` }}
                    />
                  </div>
                </div>

                <div className="text-right shrink-0 text-xs font-semibold text-[#8C5217]">
                  <div>{subj.tasksCount} tasks</div>
                  <div className="text-[10px] opacity-75">{subj.notesCount} notes</div>
                </div>
              </div>
            )
          })}

          {subjectBreakdown.length === 0 && (
            <div className="text-center py-6 text-xs text-[#8C5217]/60 italic">
              No subjects registered yet. Create subjects in Academic space to see detailed insights!
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
