import { useQuery } from "@tanstack/react-query"

export interface AnalyticsSummary {
  totalTasks: number
  completedTasks: number
  inProgressTasks: number
  todoTasks: number
  completionRate: number
  overdueTasksCount: number
  dueTodayCount: number
  totalNotes: number
  organizedNotes: number
  draftNotes: number
  totalWordCount: number
  avgWordCount: number
}

export interface PriorityBreakdown {
  HIGH: number
  MEDIUM: number
  LOW: number
}

export interface DailyActivityItem {
  date: string
  dateLabel: string
  completed: number
  created: number
}

export interface SpaceBreakdownItem {
  id: string
  name: string
  type: string
  tasksCount: number
  completedCount: number
  notesCount: number
}

export interface SubjectBreakdownItem {
  id: string
  name: string
  tasksCount: number
  completedCount: number
  notesCount: number
}

export interface AIInsight {
  type: "success" | "warning" | "info" | "tip"
  title: string
  message: string
}

export interface AnalyticsData {
  summary: AnalyticsSummary
  priorityBreakdown: PriorityBreakdown
  dailyActivity: DailyActivityItem[]
  spaceBreakdown: SpaceBreakdownItem[]
  subjectBreakdown: SubjectBreakdownItem[]
  insights: AIInsight[]
}

export function useAnalytics(days: number = 14, spaceId?: string) {
  return useQuery<AnalyticsData>({
    queryKey: ["analytics", days, spaceId],
    queryFn: async () => {
      const url = new URL("/api/analytics", window.location.origin)
      url.searchParams.append("days", days.toString())
      if (spaceId) url.searchParams.append("spaceId", spaceId)

      const res = await fetch(url.toString())
      if (!res.ok) {
        throw new Error("Failed to fetch analytics data")
      }
      return res.json()
    },
    staleTime: 1000 * 60 * 2, // 2 minutes cache
  })
}
