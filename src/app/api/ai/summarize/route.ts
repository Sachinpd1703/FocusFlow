import { NextRequest, NextResponse } from "next/server"
import { getUser } from "@/lib/auth/getUser"
import { getPrismaClient } from "@/lib/prisma"
import { createDriveClient, getFile } from "@/services/drive"

export async function POST(req: NextRequest) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json().catch(() => null)
    if (!body) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 })
    }

    const prisma = getPrismaClient()
    let noteTitle = body.title || "Study Note"
    let rawText = body.text || ""

    // 1. If noteId is provided, fetch note metadata & content
    if (body.noteId) {
      const note = await prisma.note.findFirst({
        where: { id: body.noteId, userId: user.id },
      })

      if (note) {
        noteTitle = note.title || noteTitle
        if (note.summary) {
          rawText += ` Summary: ${note.summary}`
        }

        // Fetch Google Drive content if connected
        if (user.accessToken && !note.driveFileId.startsWith("local-note-")) {
          try {
            const drive = createDriveClient(user.accessToken, user.refreshToken, user.id)
            const driveContent = await getFile(drive, note.driveFileId)
            if (driveContent) {
              noteTitle = driveContent.title || noteTitle
              if (Array.isArray(driveContent.blocks)) {
                const textBlocks = driveContent.blocks
                  .map((b: any) => (typeof b.content === "string" ? b.content : JSON.stringify(b)))
                  .join("\n")
                rawText += `\n${textBlocks}`
              }
            }
          } catch (driveErr) {
            console.warn("Drive fetch fallback in AI summarize:", driveErr)
          }
        }
      }
    }

    if (!rawText || rawText.trim().length === 0) {
      rawText = `Study topic: ${noteTitle}. Key concepts, basic study notes, practice exam questions, formulas, and active recall.`
    }

    const apiKey = process.env.GROQ_API_KEY?.trim()

    // 2. Call Groq AI API (Llama 3.3 70B) if API key exists
    if (apiKey && apiKey.length > 5) {
      try {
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
                content: `You are FocusFlow AI, an expert academic tutor and exam prep specialist.
Analyze the user's note/text and generate a structured JSON object containing:
1. Basic Study Notes summary (topic breakdown & key concepts).
2. 5 Practice Exam Questions with difficulty tags and detailed model answers.
3. High-yield Exam Cheat Sheet (formulas, core definitions, and exam pitfalls).

Strict JSON format required:
{
  "title": "${noteTitle}",
  "tldr": ["30-second bullet 1", "30-second bullet 2", "30-second bullet 3"],
  "basicNotes": [
    {
      "topic": "Core Principle 1",
      "summary": "Clear basic explanation of this topic.",
      "keyPoints": ["Key point A", "Key point B", "Key point C"]
    },
    {
      "topic": "Core Principle 2",
      "summary": "Clear basic explanation of this topic.",
      "keyPoints": ["Key point D", "Key point E"]
    }
  ],
  "examQuestions": [
    {
      "id": "q1",
      "question": "Practice Exam Question 1?",
      "answer": "Detailed model answer with step-by-step reasoning.",
      "difficulty": "BASIC",
      "markValue": "2 Marks"
    },
    {
      "id": "q2",
      "question": "Practice Exam Question 2?",
      "answer": "Detailed model answer with step-by-step reasoning.",
      "difficulty": "MEDIUM",
      "markValue": "5 Marks"
    },
    {
      "id": "q3",
      "question": "Practice Exam Question 3 (Advanced)?",
      "answer": "Detailed model answer with step-by-step reasoning.",
      "difficulty": "EXAM_LEVEL",
      "markValue": "10 Marks"
    }
  ],
  "cheatSheet": [
    { "label": "Key Equation / Theorem", "content": "Formula or key theorem explanation", "type": "formula" },
    { "label": "Crucial Term Definition", "content": "Exact definition to remember for exams", "type": "definition" },
    { "label": "High-Risk Exam Pitfall", "content": "Common mistake students make on exams", "type": "pitfall" }
  ],
  "flashcards": [
    { "question": "Active recall Q1?", "answer": "Answer 1", "category": "Concept" },
    { "question": "Active recall Q2?", "answer": "Answer 2", "category": "Exam Prep" }
  ],
  "extractedTasks": [
    { "title": "Review Chapter 1 practice problems", "priority": "HIGH" },
    { "title": "Solve exam questions for ${noteTitle}", "priority": "MEDIUM" }
  ]
}`,
              },
              {
                role: "user",
                content: `Note Title: ${noteTitle}\nNote Content:\n${rawText.slice(0, 3000)}`,
              },
            ],
            temperature: 0.6,
            max_tokens: 1800,
          }),
        })

        if (groqResponse.ok) {
          const resData = await groqResponse.json()
          const contentStr = resData.choices?.[0]?.message?.content
          if (contentStr) {
            const parsed = JSON.parse(contentStr)
            return NextResponse.json({
              success: true,
              isAI: true,
              model: "Llama 3.3 70B (Groq AI)",
              summary: parsed,
            })
          }
        }
      } catch (aiErr) {
        console.error("[GROQ_AI_SUMMARIZE_ERROR]", aiErr)
      }
    }

    // 3. Fallback synthesis if Groq API Key is not set or fails
    const fallbackSummary = generateFallbackSummary(noteTitle, rawText)
    return NextResponse.json({
      success: true,
      isAI: false,
      model: "Smart Rule Engine",
      summary: fallbackSummary,
    })
  } catch (error) {
    console.error("[AI_SUMMARIZE_POST]", error)
    return NextResponse.json({ error: "Failed to generate AI summary" }, { status: 500 })
  }
}

function generateFallbackSummary(title: string, content: string) {
  return {
    title,
    tldr: [
      `Key overview of ${title}: Fundamental principles and foundational framework.`,
      "Practical application of basic notes in exam scenarios and problem solving.",
      "High-yield formulas, essential definitions, and critical exam question practice.",
    ],
    basicNotes: [
      {
        topic: "Foundational Concepts & Principles",
        summary: `Basic summary of ${title}: Understanding core mechanisms and fundamental definitions required for academic mastery.`,
        keyPoints: [
          "Primary definition and scope of application.",
          "Essential conditions and boundary rules.",
          "Relationships between key variables.",
        ],
      },
      {
        topic: "Methodology & Problem Solving",
        summary: "Step-by-step approach to analyzing problems and applying principles in exam questions.",
        keyPoints: [
          "Identify given parameters and target variables.",
          "Apply core theorem or formula sequence.",
          "Verify units and logical constraints.",
        ],
      },
    ],
    examQuestions: [
      {
        id: "q1",
        question: `Define the core principle of ${title} and state its primary application.`,
        answer: `The core principle of ${title} provides the framework for evaluating operational parameters under standard academic constraints. Its primary application lies in solving structured problem sets.`,
        difficulty: "BASIC",
        markValue: "2 Marks",
      },
      {
        id: "q2",
        question: `Explain how ${title} is applied when analyzing complex systems. Give a 3-step solution method.`,
        answer: `1. Identify system boundaries.\n2. Apply the fundamental equation relating key variables.\n3. Validate the solution against boundary conditions.`,
        difficulty: "MEDIUM",
        markValue: "5 Marks",
      },
      {
        id: "q3",
        question: `Analyze potential edge cases in ${title} and derive the general equation under non-standard conditions.`,
        answer: `Under non-standard conditions, auxiliary parameters must be accounted for. Substitute secondary constraints into the base equation to derive the generalized solution.`,
        difficulty: "EXAM_LEVEL",
        markValue: "10 Marks",
      },
    ],
    cheatSheet: [
      {
        label: "Primary Formula / Theorem",
        content: `Core Equation: Base Function(x) -> Output Parameter`,
        type: "formula",
      },
      {
        label: "Essential Definition",
        content: `Standard definition of fundamental terms for 2-mark exam questions.`,
        type: "definition",
      },
      {
        label: "High-Risk Exam Trap",
        content: `Common mistake: Skipping unit conversion before substituting values into the formula.`,
        type: "pitfall",
      },
    ],
    flashcards: [
      {
        question: `What is the central definition of ${title}?`,
        answer: `The primary definition established in standard textbook chapters.`,
        category: "Concept",
      },
      {
        question: `What formula is used for ${title} exam problems?`,
        answer: `The fundamental equation connecting input variables to target outputs.`,
        category: "Exam Prep",
      },
    ],
    extractedTasks: [
      { title: `Review basic notes for ${title}`, priority: "HIGH" },
      { title: `Solve 3 exam questions on ${title}`, priority: "MEDIUM" },
    ],
  }
}
