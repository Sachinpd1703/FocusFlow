"use client"

import { useState } from "react"
import { useAllNotes } from "@/features/notes/queries/notesQueries"
import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries"
import {
  Sparkles,
  BookOpen,
  Brain,
  Lightbulb,
  FileText,
  HelpCircle,
  RotateCw,
  Plus,
  CheckCircle,
  Cpu,
  RefreshCw,
  Zap,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Eye,
  EyeOff,
  Award,
  GraduationCap,
} from "lucide-react"

type ViewTab = "BASIC_NOTES" | "EXAM_QUESTIONS" | "CHEATSHEET" | "FLASHCARDS"

interface ExamQuestion {
  id: string
  question: string
  answer: string
  difficulty: "BASIC" | "MEDIUM" | "EXAM_LEVEL"
  markValue?: string
}

interface BasicNoteSection {
  topic: string
  summary: string
  keyPoints: string[]
}

interface AISummaryResult {
  title: string
  tldr: string[]
  basicNotes?: BasicNoteSection[]
  examQuestions?: ExamQuestion[]
  eli5?: string
  cheatSheet: Array<{
    label: string
    content: string
    type: "formula" | "definition" | "pitfall"
  }>
  flashcards: Array<{
    question: string
    answer: string
    category: string
  }>
  extractedTasks: Array<{
    title: string
    priority: "HIGH" | "MEDIUM" | "LOW"
  }>
}

export default function AISummaryPage() {
  const { data: notes = [] } = useAllNotes()
  const { data: spaces = [] } = useWorkspace()

  const [selectedNoteId, setSelectedNoteId] = useState<string>("")
  const [customText, setCustomText] = useState<string>("")
  const [inputMode, setInputMode] = useState<"NOTE" | "CUSTOM">("NOTE")

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [activeTab, setActiveTab] = useState<ViewTab>("BASIC_NOTES")
  const [summaryData, setSummaryData] = useState<AISummaryResult | null>(null)
  const [isAIModel, setIsAIModel] = useState<boolean>(false)
  const [modelName, setModelName] = useState<string>("Groq AI")

  // Exam Questions answer toggle state
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({})

  // Interactive Flashcard state
  const [cardIndex, setCardIndex] = useState<number>(0)
  const [isFlipped, setIsFlipped] = useState<boolean>(false)

  // Added tasks tracker
  const [addedTasks, setAddedTasks] = useState<Record<number, boolean>>({})

  // Handle AI Summary Generation
  const handleGenerateSummary = async () => {
    setIsLoading(true)
    setSummaryData(null)
    setCardIndex(0)
    setIsFlipped(false)
    setRevealedAnswers({})

    try {
      let payload: any = {}
      if (inputMode === "NOTE" && selectedNoteId) {
        payload.noteId = selectedNoteId
      } else {
        payload.text = customText
        payload.title = "Custom Lecture Note"
      }

      const res = await fetch("/api/ai/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) throw new Error("Failed to generate summary")
      const data = await res.json()

      if (data.summary) {
        setSummaryData(data.summary)
        setIsAIModel(data.isAI ?? false)
        setModelName(data.model || "Groq AI")
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleAnswer = (qId: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [qId]: !prev[qId] }))
  }

  // Handle adding extracted task to Kanban DB
  const handleAddTaskToKanban = async (task: { title: string; priority: "HIGH" | "MEDIUM" | "LOW" }, idx: number) => {
    if (!spaces || spaces.length === 0) return

    try {
      const spaceId = spaces[0].id
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: task.title,
          priority: task.priority,
          spaceId: spaceId,
        }),
      })

      if (res.ok) {
        setAddedTasks((prev) => ({ ...prev, [idx]: true }))
      }
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Top Header Banner */}
      <div className="rounded-3xl border border-[#D99A43]/30 bg-gradient-to-r from-[#FFFDF9] via-[#FAF6F0] to-[#F5EAD9]/60 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D99A43]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#D99A43] to-[#8C5217] flex items-center justify-center shadow-xs">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-extrabold tracking-wider uppercase text-[#8C5217]">
              Groq AI Exam Prep Synthesizer
            </span>
            {summaryData && (
              <span
                className={`flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-extrabold rounded-full border ${
                  isAIModel
                    ? "bg-purple-500/10 text-purple-700 border-purple-500/20"
                    : "bg-amber-500/10 text-amber-800 border-amber-500/20"
                }`}
              >
                <Cpu className="w-3 h-3" />
                <span>{modelName}</span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241C14] tracking-tight">
            Basic Notes, Exam Questions & Cheat Sheet
          </h1>
          <p className="text-xs sm:text-sm text-[#8C5217]/80 font-medium max-w-2xl">
            Select any note to generate structured Basic Notes, 5 Practice Exam Questions with model answers, and high-yield Exam Cheat Sheets powered by Groq AI.
          </p>
        </div>
      </div>

      {/* Note Selector & Input Bar */}
      <div className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9] p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap pb-3 border-b border-amber-900/10">
          <div className="flex items-center gap-2 bg-[#F5EAD9]/50 p-1 rounded-2xl border border-amber-900/10 text-xs font-extrabold text-[#8C5217]">
            <button
              onClick={() => setInputMode("NOTE")}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                inputMode === "NOTE" ? "bg-[#D99A43] text-white shadow-xs" : "opacity-70 hover:opacity-100"
              }`}
            >
              Select Workspace Note
            </button>
            <button
              onClick={() => setInputMode("CUSTOM")}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                inputMode === "CUSTOM" ? "bg-[#D99A43] text-white shadow-xs" : "opacity-70 hover:opacity-100"
              }`}
            >
              Paste Custom Lecture Text
            </button>
          </div>
        </div>

        {inputMode === "NOTE" ? (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <select
              value={selectedNoteId}
              onChange={(e) => setSelectedNoteId(e.target.value)}
              className="flex-1 bg-[#FAF6F0] border border-amber-900/15 rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold text-[#241C14] focus:outline-none focus:border-[#D99A43]"
            >
              <option value="">-- Choose a Note from Workspace --</option>
              {notes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.title || "Untitled Note"} ({n.status.toLowerCase()})
                </option>
              ))}
            </select>

            <button
              onClick={handleGenerateSummary}
              disabled={isLoading || (!selectedNoteId && inputMode === "NOTE")}
              className="px-6 py-3 bg-gradient-to-r from-[#D99A43] to-[#8C5217] text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-sm hover:opacity-95 transition-all disabled:opacity-50 active:scale-95 flex items-center justify-center gap-2 shrink-0"
            >
              {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
              <span>Generate Notes & Exam Prep ✨</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <textarea
              rows={4}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Paste your lecture notes, textbook excerpt, or study materials here..."
              className="w-full bg-[#FAF6F0] border border-amber-900/15 rounded-2xl p-4 text-xs sm:text-sm font-medium text-[#241C14] focus:outline-none focus:border-[#D99A43]"
            />
            <button
              onClick={handleGenerateSummary}
              disabled={isLoading || !customText.trim()}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#D99A43] to-[#8C5217] text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-sm hover:opacity-95 transition-all disabled:opacity-50 active:scale-95 flex items-center justify-center gap-2"
            >
              {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
              <span>Synthesize Custom Text ✨</span>
            </button>
          </div>
        )}
      </div>

      {/* Loading Shimmer */}
      {isLoading && (
        <div className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9] p-8 text-center space-y-4 animate-pulse">
          <div className="w-12 h-12 rounded-2xl bg-[#D99A43]/20 text-[#8C5217] flex items-center justify-center mx-auto">
            <Brain className="w-6 h-6 animate-bounce" />
          </div>
          <h3 className="text-lg font-extrabold text-[#241C14]">Groq AI is Generating Notes & Exam Prep...</h3>
          <p className="text-xs text-[#8C5217]/70 font-medium max-w-md mx-auto">
            Creating Basic Notes summary, 5 Practice Exam Questions, Model Answers, and High-Yield Cheat Sheet.
          </p>
        </div>
      )}

      {/* Generated Summary View */}
      {summaryData && !isLoading && (
        <div className="space-y-6">
          {/* View Tab Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
            <div className="flex items-center gap-1.5 bg-[#F5EAD9]/50 p-1.5 rounded-2xl border border-amber-900/10">
              <button
                onClick={() => setActiveTab("BASIC_NOTES")}
                className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all ${
                  activeTab === "BASIC_NOTES" ? "bg-[#D99A43] text-white shadow-xs" : "text-[#8C5217]/80 hover:text-[#241C14]"
                }`}
              >
                📝 Basic Notes Summary
              </button>

              <button
                onClick={() => setActiveTab("EXAM_QUESTIONS")}
                className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all ${
                  activeTab === "EXAM_QUESTIONS" ? "bg-[#D99A43] text-white shadow-xs" : "text-[#8C5217]/80 hover:text-[#241C14]"
                }`}
              >
                ❓ Practice Exam Questions ({summaryData.examQuestions?.length || 0})
              </button>

              <button
                onClick={() => setActiveTab("CHEATSHEET")}
                className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all ${
                  activeTab === "CHEATSHEET" ? "bg-[#D99A43] text-white shadow-xs" : "text-[#8C5217]/80 hover:text-[#241C14]"
                }`}
              >
                🎯 Exam Cheat Sheet ({summaryData.cheatSheet?.length || 0})
              </button>

              <button
                onClick={() => setActiveTab("FLASHCARDS")}
                className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all ${
                  activeTab === "FLASHCARDS" ? "bg-[#D99A43] text-white shadow-xs" : "text-[#8C5217]/80 hover:text-[#241C14]"
                }`}
              >
                📇 Flashcards & Tasks
              </button>
            </div>
          </div>

          {/* TAB 1: BASIC NOTES SUMMARY */}
          {activeTab === "BASIC_NOTES" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Basic Notes Sections */}
              <div className="lg:col-span-2 space-y-6">
                {/* 30-Sec Overview */}
                <div className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9] p-6 shadow-xs space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#D99A43]">
                      Basic Notes Overview
                    </span>
                    <h2 className="text-xl font-extrabold text-[#241C14]">{summaryData.title}</h2>
                  </div>

                  <div className="space-y-2 bg-[#FAF6F0] p-4 rounded-2xl border border-amber-900/10">
                    {summaryData.tldr?.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#241C14]">
                        <span className="w-2 h-2 rounded-full bg-[#D99A43] shrink-0 mt-1.5" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Structured Topic Breakdown */}
                {summaryData.basicNotes?.map((section, idx) => (
                  <div key={idx} className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9] p-6 shadow-xs space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-amber-900/10 text-[#8C5217] flex items-center justify-center font-extrabold text-xs">
                        {idx + 1}
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#241C14]">
                        {section.topic}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm font-medium text-[#8C5217]/90 leading-relaxed bg-[#FAF6F0]/60 p-3.5 rounded-2xl border border-amber-900/5">
                      {section.summary}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] font-extrabold uppercase text-[#8C5217]/70">Key Concept Points:</span>
                      <ul className="space-y-1">
                        {section.keyPoints?.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-center gap-2 text-xs font-semibold text-[#241C14]">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-700 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* ELI5 Analogy Sidebar */}
              <div className="rounded-3xl border border-amber-900/15 bg-gradient-to-br from-[#FFFDF9] via-[#FAF6F0] to-[#F5EAD9]/40 p-6 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-800 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-[#D99A43]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#241C14]">
                    ELI5 Concept Analogy
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#8C5217]/90 leading-relaxed italic bg-white/70 p-4 rounded-2xl border border-amber-900/10">
                    "{summaryData.eli5}"
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] font-bold text-amber-900">
                  💡 Basic analogies simplify difficult textbook topics so you remember them longer!
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRACTICE EXAM QUESTIONS */}
          {activeTab === "EXAM_QUESTIONS" && (summaryData.examQuestions?.length ?? 0) > 0 && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between text-xs font-bold text-[#8C5217]">
                <span>5 Groq AI Generated Practice Exam Questions</span>
                <span className="flex items-center gap-1 font-extrabold text-amber-800 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                  <Award className="w-3.5 h-3.5" />
                  <span>Exam Practice Mode</span>
                </span>
              </div>

              <div className="space-y-4">
                {summaryData.examQuestions?.map((q, idx) => {
                  const isAnswerShown = revealedAnswers[q.id || idx.toString()]

                  let diffBadge = "bg-blue-500/10 text-blue-800 border-blue-500/20"
                  if (q.difficulty === "MEDIUM") diffBadge = "bg-amber-500/10 text-amber-800 border-amber-500/20"
                  if (q.difficulty === "EXAM_LEVEL") diffBadge = "bg-rose-500/10 text-rose-800 border-rose-500/20"

                  return (
                    <div
                      key={q.id || idx}
                      className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9] p-6 shadow-xs space-y-4 transition-all"
                    >
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-xl bg-[#D99A43] text-white flex items-center justify-center text-xs font-extrabold shadow-2xs">
                            Q{idx + 1}
                          </span>
                          <span className={`px-2.5 py-0.5 text-[10px] font-extrabold rounded-full border ${diffBadge}`}>
                            {q.difficulty}
                          </span>
                          {q.markValue && (
                            <span className="text-[11px] font-extrabold text-[#8C5217] bg-[#FAF6F0] px-2 py-0.5 rounded-lg border border-amber-900/10">
                              {q.markValue}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => toggleAnswer(q.id || idx.toString())}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF6F0] hover:bg-[#F5EAD9] border border-amber-900/15 text-[#8C5217] font-extrabold text-xs rounded-xl transition-all active:scale-95"
                        >
                          {isAnswerShown ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Hide Model Answer</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5 text-[#D99A43]" />
                              <span>Show Model Answer</span>
                            </>
                          )}
                        </button>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold text-[#241C14] leading-relaxed">
                        {q.question}
                      </h3>

                      {isAnswerShown && (
                        <div className="p-4 rounded-2xl bg-emerald-950/5 border border-emerald-800/15 space-y-2 animate-fade-in">
                          <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 uppercase">
                            <CheckCircle className="w-4 h-4 text-emerald-700" />
                            <span>Detailed Model Answer & Marking Scheme:</span>
                          </div>
                          <p className="text-xs sm:text-sm font-semibold text-[#241C14] leading-relaxed whitespace-pre-line">
                            {q.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* TAB 3: HIGH-YIELD EXAM CHEAT SHEET */}
          {activeTab === "CHEATSHEET" && (summaryData.cheatSheet?.length ?? 0) > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {summaryData.cheatSheet.map((item, idx) => {
                let badgeBg = "bg-amber-500/10 text-amber-800 border-amber-500/20"
                let Icon = BookOpen

                if (item.type === "formula") {
                  badgeBg = "bg-blue-500/10 text-blue-800 border-blue-500/20"
                  Icon = Zap
                } else if (item.type === "pitfall") {
                  badgeBg = "bg-rose-500/10 text-rose-800 border-rose-500/20"
                  Icon = ShieldAlert
                }

                return (
                  <div
                    key={idx}
                    className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9] p-6 shadow-xs space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className={`px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-full border ${badgeBg}`}>
                          {item.type}
                        </span>
                        <Icon className="w-4 h-4 text-[#8C5217]/60" />
                      </div>
                      <h4 className="text-sm font-extrabold text-[#241C14]">{item.label}</h4>
                      <p className="text-xs sm:text-sm font-semibold text-[#8C5217]/90 leading-relaxed bg-[#FAF6F0] p-3.5 rounded-2xl border border-amber-900/5">
                        {item.content}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* TAB 4: FLASHCARDS & EXTRACTED TASKS */}
          {activeTab === "FLASHCARDS" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Interactive Flashcards */}
              {(summaryData.flashcards?.length ?? 0) > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-extrabold text-[#8C5217]">
                    <span>Active Recall Flashcard ({cardIndex + 1} / {summaryData.flashcards?.length || 0})</span>
                  </div>

                  <div
                    onClick={() => setIsFlipped((prev) => !prev)}
                    className="w-full h-64 cursor-pointer perspective-1000"
                  >
                    <div
                      className={`relative w-full h-full rounded-3xl border border-[#D99A43]/30 bg-[#FFFDF9] shadow-lg p-6 flex flex-col justify-between items-center text-center transition-all duration-500 transform ${
                        isFlipped ? "bg-[#FAF6F0]" : ""
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase text-[#D99A43]">
                        <RotateCw className="w-3 h-3" />
                        <span>{isFlipped ? "Answer (Click to Flip)" : "Question (Click to Flip)"}</span>
                      </div>

                      <div className="my-auto px-2">
                        {isFlipped ? (
                          <p className="text-sm font-bold text-emerald-950 leading-relaxed">
                            {summaryData.flashcards[cardIndex].answer}
                          </p>
                        ) : (
                          <p className="text-base font-extrabold text-[#241C14] leading-relaxed">
                            {summaryData.flashcards[cardIndex].question}
                          </p>
                        )}
                      </div>

                      <div className="text-[10px] font-bold text-[#8C5217]/60">
                        Click card to toggle front/back
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <button
                      disabled={cardIndex === 0}
                      onClick={() => {
                        setIsFlipped(false)
                        setCardIndex((prev) => Math.max(0, prev - 1))
                      }}
                      className="px-3.5 py-2 bg-[#FAF6F0] border border-amber-900/10 text-[#8C5217] font-extrabold text-xs rounded-xl hover:bg-[#F5EAD9] disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <button
                      disabled={cardIndex === (summaryData.flashcards?.length || 1) - 1}
                      onClick={() => {
                        setIsFlipped(false)
                        setCardIndex((prev) => Math.min((summaryData.flashcards?.length || 1) - 1, prev + 1))
                      }}
                      className="px-3.5 py-2 bg-[#FAF6F0] border border-amber-900/10 text-[#8C5217] font-extrabold text-xs rounded-xl hover:bg-[#F5EAD9] disabled:opacity-40"
                    >
                      Next Card
                    </button>
                  </div>
                </div>
              )}

              {/* Extracted Subtasks */}
              {(summaryData.extractedTasks?.length ?? 0) > 0 && (
                <div className="space-y-4">
                  <span className="text-xs font-extrabold text-[#8C5217] uppercase tracking-wider">
                    Extracted Study Subtasks ({summaryData.extractedTasks?.length || 0})
                  </span>

                  <div className="space-y-3">
                    {summaryData.extractedTasks?.map((task, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3.5 rounded-2xl border border-amber-900/10 bg-[#FFFDF9] shadow-2xs gap-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-2 h-2 rounded-full bg-[#D99A43] shrink-0" />
                          <span className="text-xs font-extrabold text-[#241C14] truncate">
                            {task.title}
                          </span>
                        </div>

                        {addedTasks[idx] ? (
                          <span className="flex items-center gap-1 text-[11px] font-extrabold text-emerald-600 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-xl shrink-0">
                            <CheckCircle className="w-3 h-3" />
                            <span>Added</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => handleAddTaskToKanban(task, idx)}
                            className="flex items-center gap-1 px-2.5 py-1 bg-[#FAF6F0] hover:bg-[#F5EAD9] border border-amber-900/15 text-[#8C5217] font-extrabold text-[11px] rounded-xl shadow-2xs active:scale-95 transition-all shrink-0"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Add Task</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
