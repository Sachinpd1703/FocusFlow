"use client"

import { useState } from "react"
import AnalyticsHeader from "@/features/analytics/components/AnalyticsHeader"
import StatCards from "@/features/analytics/components/StatCards"
import TaskVelocityChart from "@/features/analytics/components/TaskVelocityChart"
import PriorityDistribution from "@/features/analytics/components/PriorityDistribution"
import SpaceSubjectBreakdown from "@/features/analytics/components/SpaceSubjectBreakdown"
import AIInsightsCard from "@/features/analytics/components/AIInsightsCard"
import { useAnalytics } from "@/features/analytics/api/useAnalytics"
import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries"
import { AlertCircle } from "lucide-react"

function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-32 bg-[#F5EAD9]/40 border border-amber-900/10 rounded-3xl" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-36 bg-[#F5EAD9]/40 border border-amber-900/10 rounded-3xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-72 bg-[#F5EAD9]/40 border border-amber-900/10 rounded-3xl" />
        <div className="h-72 bg-[#F5EAD9]/40 border border-amber-900/10 rounded-3xl" />
      </div>
      <div className="h-48 bg-[#F5EAD9]/40 border border-amber-900/10 rounded-3xl" />
    </div>
  )
}

export default function AnalyticsPage() {
  const [days, setDays] = useState<number>(14)
  const [spaceId, setSpaceId] = useState<string | undefined>(undefined)

  const { data: analytics, isLoading, isError, refetch, isFetching } = useAnalytics(days, spaceId)
  const { data: spaces = [] } = useWorkspace()

  if (isLoading) {
    return (
      <div className="p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <LoadingSkeleton />
      </div>
    )
  }

  if (isError || !analytics) {
    return (
      <div className="p-6 sm:p-12 max-w-2xl mx-auto text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-extrabold text-[#241C14]">Failed to load analytics</h2>
        <p className="text-xs sm:text-sm text-[#8C5217]/80">
          There was an error calculating your workspace metrics. Please make sure you are logged in and try refreshing.
        </p>
        <button
          onClick={() => refetch()}
          className="px-5 py-2.5 bg-gradient-to-r from-[#D99A43] to-[#8C5217] text-white font-bold text-xs rounded-xl shadow-sm hover:opacity-95 transition-opacity"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Header with Filters */}
      <AnalyticsHeader
        days={days}
        setDays={setDays}
        spaceId={spaceId}
        setSpaceId={setSpaceId}
        spaces={spaces.map((s) => ({ id: s.id, name: s.name }))}
        onRefresh={refetch}
        isFetching={isFetching}
      />

      {/* Top Stat Cards */}
      <StatCards summary={analytics.summary} />

      {/* AI Smart Insights */}
      <AIInsightsCard insights={analytics.insights} />

      {/* Main Visuals Grid: Task Velocity & Priority Balance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-w-0">
        <div className="lg:col-span-2 min-w-0">
          <TaskVelocityChart dailyActivity={analytics.dailyActivity} />
        </div>
        <div className="min-w-0">
          <PriorityDistribution priorityBreakdown={analytics.priorityBreakdown} />
        </div>
      </div>

      {/* Space & Subject Breakdown */}
      <SpaceSubjectBreakdown
        spaceBreakdown={analytics.spaceBreakdown}
        subjectBreakdown={analytics.subjectBreakdown}
      />
    </div>
  )
}
