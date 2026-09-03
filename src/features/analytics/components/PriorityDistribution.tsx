"use client"

import { PieChart, AlertCircle, ArrowUpCircle, ArrowDownCircle } from "lucide-react"
import { PriorityBreakdown } from "../api/useAnalytics"

interface Props {
  priorityBreakdown: PriorityBreakdown
}

export default function PriorityDistribution({ priorityBreakdown }: Props) {
  const { HIGH, MEDIUM, LOW } = priorityBreakdown
  const total = HIGH + MEDIUM + LOW

  const highPct = total > 0 ? Math.round((HIGH / total) * 100) : 0
  const mediumPct = total > 0 ? Math.round((MEDIUM / total) * 100) : 0
  const lowPct = total > 0 ? Math.round((LOW / total) * 100) : 0

  return (
    <div className="rounded-3xl border border-amber-900/10 bg-[#FAF6F0] p-4 sm:p-6 shadow-sm flex flex-col justify-between space-y-4 sm:space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
            <PieChart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-700" />
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#241C14]">
            Workload Priority Balance
          </h3>
        </div>
        <p className="text-[11px] sm:text-xs text-[#8C5217]/75 font-medium mt-1">
          Distribution of your active & completed tasks by priority status.
        </p>
      </div>

      {/* Multi-Segment Stacked Bar */}
      <div className="space-y-2">
        <div className="h-4 w-full bg-[#F5EAD9] rounded-full overflow-hidden flex gap-0.5 p-0.5">
          {HIGH > 0 && (
            <div
              className="h-full bg-rose-500 rounded-l-full transition-all duration-500"
              style={{ width: `${highPct}%` }}
              title={`High Priority: ${HIGH}`}
            />
          )}
          {MEDIUM > 0 && (
            <div
              className="h-full bg-amber-500 transition-all duration-500"
              style={{ width: `${mediumPct}%` }}
              title={`Medium Priority: ${MEDIUM}`}
            />
          )}
          {LOW > 0 && (
            <div
              className="h-full bg-sky-500 rounded-r-full transition-all duration-500"
              style={{ width: `${lowPct}%` }}
              title={`Low Priority: ${LOW}`}
            />
          )}
        </div>
        {total === 0 && (
          <div className="text-center text-xs text-[#8C5217]/60 italic py-1">
            No tasks recorded yet.
          </div>
        )}
      </div>

      {/* Breakdown Items List */}
      <div className="space-y-3">
        {/* High Priority */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#F5EAD9]/50 border border-amber-900/5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-rose-500/15 flex items-center justify-center">
              <AlertCircle className="w-4 h-4 text-rose-600" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#241C14]">High Priority</span>
              <span className="text-[10px] text-rose-700 block font-semibold">Urgent action required</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-sm font-extrabold text-[#241C14]">{HIGH}</span>
            <span className="text-[11px] text-[#8C5217]/70 font-semibold block">{highPct}%</span>
          </div>
        </div>

        {/* Medium Priority */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#F5EAD9]/50 border border-amber-900/5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-amber-500/15 flex items-center justify-center">
              <ArrowUpCircle className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#241C14]">Medium Priority</span>
              <span className="text-[10px] text-amber-800 block font-semibold">Standard tasks</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-sm font-extrabold text-[#241C14]">{MEDIUM}</span>
            <span className="text-[11px] text-[#8C5217]/70 font-semibold block">{mediumPct}%</span>
          </div>
        </div>

        {/* Low Priority */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#F5EAD9]/50 border border-amber-900/5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-sky-500/15 flex items-center justify-center">
              <ArrowDownCircle className="w-4 h-4 text-sky-600" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#241C14]">Low Priority</span>
              <span className="text-[10px] text-sky-800 block font-semibold">Flexible deadlines</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-sm font-extrabold text-[#241C14]">{LOW}</span>
            <span className="text-[11px] text-[#8C5217]/70 font-semibold block">{lowPct}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
