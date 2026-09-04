"use client"

import { BarChart3, RefreshCw, Calendar, Filter } from "lucide-react"

interface Props {
  days: number
  setDays: (days: number) => void
  spaceId: string | undefined
  setSpaceId: (spaceId: string | undefined) => void
  spaces: Array<{ id: string; name: string }>
  onRefresh: () => void
  isFetching: boolean
}

export default function AnalyticsHeader({
  days,
  setDays,
  spaceId,
  setSpaceId,
  spaces,
  onRefresh,
  isFetching,
}: Props) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gradient-to-r from-[#FFFDF9] via-[#FDF9F2] to-[#F7EFE5] p-4 sm:p-8 rounded-3xl border border-amber-900/10 shadow-[0_20px_50px_rgba(120,80,30,0.06)] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none translate-x-12 -translate-y-12">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-[#D99A43] to-[#8C5217] blur-3xl" />
      </div>

      <div className="relative z-10 space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-[#D99A43] to-[#8C5217] flex items-center justify-center shadow-md shrink-0">
            <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-[#241C14] tracking-tight">
            Productivity Analytics
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-[#8C5217]/80 font-medium pl-0.5">
          Track task completion rates, note organization metrics, and workspace performance.
        </p>
      </div>

      {/* Control Pills Bar */}
      <div className="relative z-10 flex flex-wrap items-center gap-2.5">
        {/* Date Filter Pills */}
        <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto bg-[#FAF6F0] border border-amber-900/15 rounded-2xl p-1 shadow-xs">
          <Calendar className="w-4 h-4 text-[#8C5217] ml-2 hidden sm:inline-block" />
          {[
            { label: "7 Days", value: 7 },
            { label: "14 Days", value: 14 },
            { label: "30 Days", value: 30 },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => setDays(option.value)}
              className={`flex-1 sm:flex-initial px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                days === option.value
                  ? "bg-gradient-to-r from-[#D99A43] to-[#8C5217] text-white shadow-xs"
                  : "text-[#241C14] hover:bg-[#F5EAD9]/60"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Space Filter */}
          {spaces.length > 0 && (
            <div className="flex-1 sm:flex-initial flex items-center gap-2 bg-[#FAF6F0] border border-amber-900/15 rounded-2xl px-3 py-2 shadow-xs">
              <Filter className="w-4 h-4 text-[#8C5217] shrink-0" />
              <select
                value={spaceId || ""}
                onChange={(e) => setSpaceId(e.target.value || undefined)}
                className="bg-transparent text-xs font-bold text-[#241C14] focus:outline-none cursor-pointer w-full pr-1"
              >
                <option value="">All Spaces</option>
                {spaces.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isFetching}
            className="p-2.5 bg-[#FAF6F0] hover:bg-[#F5EAD9] border border-amber-900/15 text-[#8C5217] rounded-2xl transition-all shadow-xs active:scale-95 disabled:opacity-50 shrink-0"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  )
}

