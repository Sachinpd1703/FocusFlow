"use client"

import { useState } from "react"
import { TrendingUp, CheckCircle2, PlusCircle } from "lucide-react"
import { DailyActivityItem } from "../api/useAnalytics"

interface Props {
  dailyActivity: DailyActivityItem[]
}

export default function TaskVelocityChart({ dailyActivity }: Props) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  // Calculate max count for scaling chart height
  const maxVal = Math.max(
    ...dailyActivity.map((d) => Math.max(d.completed, d.created)),
    5
  )

  const totalCompletedPeriod = dailyActivity.reduce((acc, d) => acc + d.completed, 0)
  const totalCreatedPeriod = dailyActivity.reduce((acc, d) => acc + d.created, 0)

  // Smart label sampling based on total days to prevent overlapping text
  const labelInterval = dailyActivity.length > 20 ? 3 : dailyActivity.length > 12 ? 2 : 1

  return (
    <div className="rounded-3xl border border-amber-900/10 bg-[#FAF6F0] p-4 sm:p-6 shadow-sm space-y-4 sm:space-y-6 overflow-hidden w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
              <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D99A43]" />
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#241C14]">
              Task Velocity & Activity Trend
            </h3>
          </div>
          <p className="text-[11px] sm:text-xs text-[#8C5217]/75 font-medium mt-1">
            Comparison of completed tasks vs newly created tasks per day.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-bold text-[#241C14] shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-md bg-gradient-to-tr from-[#D99A43] to-[#8C5217]" />
            <span>Completed ({totalCompletedPeriod})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-md bg-[#EADCC9] border border-amber-900/20" />
            <span>Created ({totalCreatedPeriod})</span>
          </div>
        </div>
      </div>

      {/* Scrollable Chart Canvas */}
      <div className="w-full overflow-x-auto pt-8 sm:pt-10 pb-2 custom-scrollbar">
        <div
          className="h-40 sm:h-56 flex items-end justify-between gap-1 sm:gap-2 px-2 border-b border-amber-900/15"
          style={{ minWidth: `${Math.max(dailyActivity.length * 32, 340)}px` }}
        >
          {dailyActivity.map((item, idx) => {
            const completedHeight = (item.completed / maxVal) * 100
            const createdHeight = (item.created / maxVal) * 100
            const isHovered = hoveredIndex === idx
            const showLabel = idx % labelInterval === 0 || idx === dailyActivity.length - 1

            return (
              <div
                key={item.date}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setHoveredIndex(hoveredIndex === idx ? null : idx)}
                className="flex-1 h-full flex flex-col justify-end items-center group relative cursor-pointer min-w-[24px]"
              >
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute -top-16 z-30 bg-[#241C14] text-white p-2 rounded-xl text-[11px] shadow-lg whitespace-nowrap pointer-events-none animate-in fade-in zoom-in duration-150 -translate-x-1/2 left-1/2">
                    <div className="font-bold border-b border-white/20 pb-1 mb-1">
                      {item.dateLabel}
                    </div>
                    <div className="flex items-center gap-2 text-amber-300">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Done: {item.completed}
                    </div>
                    <div className="flex items-center gap-2 text-stone-300">
                      <PlusCircle className="w-3.5 h-3.5" /> New: {item.created}
                    </div>
                  </div>
                )}

                {/* Bars Pair */}
                <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 h-full">
                  {/* Completed Bar */}
                  <div
                    className={`w-2 sm:w-3.5 rounded-t-md transition-all duration-300 ${
                      item.completed > 0
                        ? "bg-gradient-to-t from-[#8C5217] to-[#D99A43] group-hover:brightness-110"
                        : "bg-amber-900/5"
                    }`}
                    style={{ height: `${Math.max(completedHeight, 4)}%` }}
                  />
                  {/* Created Bar */}
                  <div
                    className={`w-2 sm:w-3.5 rounded-t-md transition-all duration-300 ${
                      item.created > 0
                        ? "bg-[#EADCC9] border-t border-amber-900/20 group-hover:bg-[#E2CEB5]"
                        : "bg-amber-900/5"
                    }`}
                    style={{ height: `${Math.max(createdHeight, 4)}%` }}
                  />
                </div>

                {/* Date Label */}
                <div className="h-6 flex items-center justify-center mt-2 w-full">
                  {showLabel ? (
                    <span className="text-[10px] sm:text-xs font-semibold text-[#8C5217]/70 whitespace-nowrap">
                      {item.dateLabel}
                    </span>
                  ) : (
                    <span className="w-1 h-1 rounded-full bg-[#8C5217]/20" />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

