import { NextRequest, NextResponse } from "next/server"
import { getUser } from "@/lib/auth/getUser"
import { getPrismaClient } from "@/lib/prisma"
import { subDays, startOfDay, endOfDay, format, isAfter, isBefore, isSameDay } from "date-fns"

export async function GET(req: NextRequest) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const spaceId = searchParams.get("spaceId") || undefined
    const daysParam = parseInt(searchParams.get("days") || "14", 10)
    const daysCount = isNaN(daysParam) ? 14 : Math.min(Math.max(daysParam, 7), 90)

    const prisma = getPrismaClient()

    // 1. Fetch user's tasks
    const tasks = await prisma.task.findMany({
      where: {
        userId: user.id,
        deletedAt: null,
        ...(spaceId ? { spaceId } : {}),
      },
      include: {
        space: {
          select: { id: true, name: true, type: true },
        },
        subject: {
          select: { id: true, name: true },
        },
      },
    })

    // 2. Fetch user's notes
    const notes = await prisma.note.findMany({
      where: {
        userId: user.id,
        ...(spaceId ? { spaceId } : {}),
      },
      include: {
        space: {
          select: { id: true, name: true },
        },
        subject: {
          select: { id: true, name: true },
        },
      },
    })

    // 3. Compute Task Metrics
    const totalTasks = tasks.length
    const completedTasks = tasks.filter((t) => t.status === "DONE")
    const inProgressTasks = tasks.filter((t) => t.status === "IN_PROGRESS")
    const todoTasks = tasks.filter((t) => t.status === "TODO")

    const completionRate = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0

    // Priority breakdown
    const priorityBreakdown = {
      HIGH: tasks.filter((t) => t.priority === "HIGH").length,
      MEDIUM: tasks.filter((t) => t.priority === "MEDIUM").length,
      LOW: tasks.filter((t) => t.priority === "LOW").length,
    }

    // Overdue tasks
    const now = new Date()
    const overdueTasksCount = tasks.filter(
      (t) => t.status !== "DONE" && t.dueDate && isBefore(new Date(t.dueDate), startOfDay(now))
    ).length

    // Due today tasks
    const dueTodayCount = tasks.filter(
      (t) => t.status !== "DONE" && t.dueDate && isSameDay(new Date(t.dueDate), now)
    ).length

    // 4. Compute Daily Activity Trend (for the last `daysCount` days)
    const startDate = subDays(startOfDay(now), daysCount - 1)
    const dailyActivity: Array<{
      date: string
      dateLabel: string
      completed: number
      created: number
    }> = []

    for (let i = 0; i < daysCount; i++) {
      const currentDay = subDays(startOfDay(now), daysCount - 1 - i)
      const dayStart = startOfDay(currentDay)
      const dayEnd = endOfDay(currentDay)

      const completedOnDay = tasks.filter(
        (t) =>
          t.status === "DONE" &&
          t.updatedAt &&
          isAfter(new Date(t.updatedAt), dayStart) &&
          isBefore(new Date(t.updatedAt), dayEnd)
      ).length

      const createdOnDay = tasks.filter(
        (t) =>
          t.createdAt &&
          isAfter(new Date(t.createdAt), dayStart) &&
          isBefore(new Date(t.createdAt), dayEnd)
      ).length

      dailyActivity.push({
        date: format(currentDay, "yyyy-MM-dd"),
        dateLabel: format(currentDay, daysCount > 14 ? "MMM d" : "EEE d"),
        completed: completedOnDay,
        created: createdOnDay,
      })
    }

    // 5. Compute Space Breakdown
    const spaceMap = new Map<string, { id: string; name: string; type: string; tasksCount: number; completedCount: number; notesCount: number }>()

    tasks.forEach((t) => {
      if (t.space) {
        const existing = spaceMap.get(t.space.id) || {
          id: t.space.id,
          name: t.space.name,
          type: t.space.type,
          tasksCount: 0,
          completedCount: 0,
          notesCount: 0,
        }
        existing.tasksCount++
        if (t.status === "DONE") existing.completedCount++
        spaceMap.set(t.space.id, existing)
      }
    })

    notes.forEach((n) => {
      if (n.space) {
        const existing = spaceMap.get(n.space.id) || {
          id: n.space.id,
          name: n.space.name,
          type: "CUSTOM",
          tasksCount: 0,
          completedCount: 0,
          notesCount: 0,
        }
        existing.notesCount++
        spaceMap.set(n.space.id, existing)
      }
    })

    const spaceBreakdown = Array.from(spaceMap.values())

    // 6. Compute Subject Breakdown
    const subjectMap = new Map<string, { id: string; name: string; tasksCount: number; completedCount: number; notesCount: number }>()

    tasks.forEach((t) => {
      if (t.subject) {
        const existing = subjectMap.get(t.subject.id) || {
          id: t.subject.id,
          name: t.subject.name,
          tasksCount: 0,
          completedCount: 0,
          notesCount: 0,
        }
        existing.tasksCount++
        if (t.status === "DONE") existing.completedCount++
        subjectMap.set(t.subject.id, existing)
      }
    })

    notes.forEach((n) => {
      if (n.subject) {
        const existing = subjectMap.get(n.subject.id) || {
          id: n.subject.id,
          name: n.subject.name,
          tasksCount: 0,
          completedCount: 0,
          notesCount: 0,
        }
        existing.notesCount++
        subjectMap.set(n.subject.id, existing)
      }
    })

    const subjectBreakdown = Array.from(subjectMap.values())

    // 7. Compute Note Stats
    const totalNotes = notes.length
    const organizedNotes = notes.filter((n) => n.status === "ORGANIZED").length
    const draftNotes = notes.filter((n) => n.status === "DRAFT").length
    const totalWordCount = notes.reduce((acc, n) => acc + (n.wordCount || 0), 0)
    const avgWordCount = totalNotes > 0 ? Math.round(totalWordCount / totalNotes) : 0

    // 8. Generate AI Insights based on real stats
    const insights: Array<{ type: "success" | "warning" | "info" | "tip"; title: string; message: string }> = []

    if (completionRate >= 70) {
      insights.push({
        type: "success",
        title: "High Productivity Momentum",
        message: `Outstanding job! You have completed ${completionRate}% of all your tasks. Keep up the great pace.`,
      })
    } else if (completionRate > 0 && completionRate < 40) {
      insights.push({
        type: "warning",
        title: "Task Backlog Alert",
        message: `Your task completion rate is ${completionRate}%. Try focusing on 2-3 High Priority tasks today to build momentum.`,
      })
    }

    if (overdueTasksCount > 0) {
      insights.push({
        type: "warning",
        title: `${overdueTasksCount} Overdue ${overdueTasksCount === 1 ? "Task" : "Tasks"}`,
        message: `You have ${overdueTasksCount} overdue ${overdueTasksCount === 1 ? "task that needs" : "tasks that need"} attention. Reschedule or tackle them in Focus Mode.`,
      })
    }

    if (priorityBreakdown.HIGH > 0 && priorityBreakdown.HIGH > totalTasks * 0.5) {
      insights.push({
        type: "info",
        title: "High Priority Heavy Workload",
        message: `Over 50% of your current workload is set to High Priority. Consider reprioritizing non-urgent items to avoid burnout.`,
      })
    }

    if (organizedNotes > 0) {
      insights.push({
        type: "tip",
        title: "Note Organization Mastery",
        message: `${organizedNotes} of ${totalNotes} notes are fully organized with ${totalWordCount.toLocaleString()} total words written across your workspace.`,
      })
    } else if (totalNotes === 0 && totalTasks === 0) {
      insights.push({
        type: "info",
        title: "Welcome to Analytics",
        message: "Start adding tasks and notes in your workspace to see your personalized productivity trends and insights here!",
      })
    }

    // Return compiled analytics payload
    return NextResponse.json({
      summary: {
        totalTasks,
        completedTasks: completedTasks.length,
        inProgressTasks: inProgressTasks.length,
        todoTasks: todoTasks.length,
        completionRate,
        overdueTasksCount,
        dueTodayCount,
        totalNotes,
        organizedNotes,
        draftNotes,
        totalWordCount,
        avgWordCount,
      },
      priorityBreakdown,
      dailyActivity,
      spaceBreakdown,
      subjectBreakdown,
      insights,
    })
  } catch (error) {
    console.error("[ANALYTICS_GET]", error)
    return NextResponse.json({ error: "Failed to load analytics data" }, { status: 500 })
  }
}
