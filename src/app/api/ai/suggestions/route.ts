import { NextRequest, NextResponse } from "next/server"
import { getUser } from "@/lib/auth/getUser"
import { getPrismaClient } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const prisma = getPrismaClient()

    // 1. Fetch user workspace context
    const tasks = await prisma.task.findMany({
      where: { userId: user.id, deletedAt: null },
      include: {
        space: { select: { id: true, name: true, type: true } },
        subject: { select: { id: true, name: true } },
      },
      take: 20,
    })

    const notes = await prisma.note.findMany({
      where: { userId: user.id },
      include: {
        space: { select: { id: true, name: true } },
        subject: { select: { id: true, name: true } },
      },
      take: 20,
    })

    const spaces = await prisma.space.findMany({
      where: { userId: user.id },
      include: { subjects: true },
    })

    const apiKey = process.env.GROQ_API_KEY?.trim()

    // If GROQ_API_KEY is available, call Groq AI API (Llama 3.3 70B)
    if (apiKey && apiKey.length > 5) {
      try {
        const payloadSummary = {
          tasks: tasks.map((t) => ({
            title: t.title,
            priority: t.priority,
            status: t.status,
            dueDate: t.dueDate ? t.dueDate.toISOString() : null,
            space: t.space?.name,
            subject: t.subject?.name,
          })),
          notes: notes.map((n) => ({
            title: n.title || "Untitled Note",
            status: n.status,
            wordCount: n.wordCount || 0,
            space: n.space?.name,
            subject: n.subject?.name,
          })),
          spaces: spaces.map((s) => ({
            name: s.name,
            subjects: s.subjects.map((sub) => sub.name),
          })),
        }

        const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            response_format: { type: "json_object" },
            messages: [
              {
                role: "system",
                content: `You are FocusFlow AI, a world-class personalized study coach and productivity assistant. 
Analyze the student's task workload, pending due dates, draft note filings, and subject balances.
Return a valid JSON object with key "suggestions" containing an array of 4-5 actionable recommendations.

Strict JSON format required:
{
  "suggestions": [
    {
      "id": "ai-1",
      "category": "FOCUS" | "PRIORITY" | "NOTES" | "SUBJECTS",
      "categoryLabel": "Focus & Energy" | "Priority Alert" | "Notes & Filing" | "Subject Balance",
      "title": "Short punchy title (max 7 words)",
      "description": "Clear 2-sentence actionable advice referencing real subjects/tasks from user data.",
      "tag": "AI Recommendation" | "High Priority" | "Study Alert",
      "tagColor": "bg-amber-500/10 text-amber-800 border-amber-500/20",
      "iconType": "Clock" | "AlertTriangle" | "FileText" | "BookOpen" | "Flame",
      "actionText": "Short Button Label",
      "actionUrl": "/dashboard/focus" | "/dashboard/tasks/global?filter=today" | "/dashboard/notes" | "/dashboard/analytics"
    }
  ]
}`,
              },
              {
                role: "user",
                content: `Here is my current workspace data: ${JSON.stringify(payloadSummary)}`,
              },
            ],
            temperature: 0.7,
            max_tokens: 1200,
          }),
        })

        if (groqResponse.ok) {
          const resData = await groqResponse.json()
          const contentStr = resData.choices?.[0]?.message?.content
          if (contentStr) {
            const parsed = JSON.parse(contentStr)
            if (parsed.suggestions && Array.isArray(parsed.suggestions)) {
              return NextResponse.json({
                success: true,
                isAI: true,
                model: "Llama 3.3 70B (Groq AI)",
                suggestions: parsed.suggestions,
              })
            }
          }
        }
      } catch (aiErr) {
        console.error("[GROQ_AI_API_ERROR]", aiErr)
      }
    }

    // Fallback: Smart Rule-Based Recommendations if Groq API Key is absent or fails
    const fallbackSuggestions = generateRuleBasedSuggestions(tasks, notes, spaces)
    return NextResponse.json({
      success: true,
      isAI: false,
      model: "Smart Rule Engine",
      suggestions: fallbackSuggestions,
    })
  } catch (error) {
    console.error("[AI_SUGGESTIONS_GET]", error)
    return NextResponse.json({ error: "Failed to load AI suggestions" }, { status: 500 })
  }
}

function generateRuleBasedSuggestions(tasks: any[], notes: any[], spaces: any[]) {
  const list = []

  const highPriority = tasks.filter((t) => t.priority === "HIGH")
  const draftNotes = notes.filter((n) => n.status === "DRAFT")

  list.push({
    id: "fb-1",
    category: "FOCUS",
    categoryLabel: "Focus & Energy",
    title: "Optimal Focus Window Available",
    description: `You have ${tasks.length} active tasks in your workspace. Start a 25-minute Pomodoro session with lo-fi ambient audio to build momentum.`,
    tag: "Recommended",
    tagColor: "bg-amber-500/10 text-amber-800 border-amber-500/20",
    iconType: "Clock",
    actionText: "Start Focus Session ⏱️",
    actionUrl: "/dashboard/focus",
  })

  if (highPriority.length > 0) {
    const top = highPriority[0]
    list.push({
      id: "fb-2",
      category: "PRIORITY",
      categoryLabel: "Priority Alert",
      title: `Tackle High Priority: "${top.title}"`,
      description: `Task "${top.title}" is marked HIGH priority in ${top.space?.name || "your workspace"}. Complete urgent tasks early to prevent stress.`,
      tag: "High Priority",
      tagColor: "bg-rose-500/10 text-rose-800 border-rose-500/20",
      iconType: "AlertTriangle",
      actionText: "Tackle in Planner 📅",
      actionUrl: "/dashboard/tasks/global?filter=today",
    })
  }

  if (draftNotes.length > 0) {
    list.push({
      id: "fb-3",
      category: "NOTES",
      categoryLabel: "Notes & Filing",
      title: `${draftNotes.length} Draft Note(s) Pending Filing`,
      description: "Organize un-filed draft notes into spaces and subjects for quick searchability.",
      tag: "Organization",
      tagColor: "bg-blue-500/10 text-blue-800 border-blue-500/20",
      iconType: "FileText",
      actionText: "Organize Notes 📝",
      actionUrl: "/dashboard/notes",
    })
  }

  if (spaces.length > 0 && spaces[0].subjects?.length > 0) {
    const sub = spaces[0].subjects[0]
    list.push({
      id: "fb-4",
      category: "SUBJECTS",
      categoryLabel: "Subject Balance",
      title: `Active Review: ${sub.name}`,
      description: `Review chapter notes and update task milestones for ${sub.name} to maintain balanced academic progress.`,
      tag: "Academic Balance",
      tagColor: "bg-purple-500/10 text-purple-800 border-purple-500/20",
      iconType: "BookOpen",
      actionText: `Open ${sub.name} Notes 📚`,
      actionUrl: `/dashboard/notes?subjectId=${sub.id}`,
    })
  }

  list.push({
    id: "fb-5",
    category: "PRIORITY",
    categoryLabel: "Momentum",
    title: "Track Your Study Velocity",
    description: "Check your task completion rate and weekly workspace velocity metrics.",
    tag: "Analytics",
    tagColor: "bg-emerald-500/10 text-emerald-800 border-emerald-500/20",
    iconType: "Flame",
    actionText: "View Analytics Insights 📊",
    actionUrl: "/dashboard/analytics",
  })

  return list
}
