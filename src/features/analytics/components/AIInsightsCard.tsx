"use client"

import { Sparkles, CheckCircle2, AlertTriangle, Info, Lightbulb } from "lucide-react"
import { AIInsight } from "../api/useAnalytics"

interface Props {
  insights: AIInsight[]
}

export default function AIInsightsCard({ insights }: Props) {
  if (!insights || insights.length === 0) return null

  return (
    <div className="rounded-3xl border border-amber-900/10 bg-gradient-to-br from-[#FFFDF9] via-[#FAF6F0] to-[#F5EAD9]/40 p-4 sm:p-6 shadow-sm space-y-3 sm:space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-[#D99A43] to-[#8C5217] flex items-center justify-center shadow-xs shrink-0">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#241C14]">
            AI Productivity Recommendations
          </h3>
          <p className="text-[11px] sm:text-xs text-[#8C5217]/75 font-medium">
            Smart insights generated dynamically based on your workspace habits.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        {insights.map((insight, idx) => {
          let badgeBg = "bg-amber-500/10 text-amber-800 border-amber-500/20"
          let Icon = Lightbulb

          if (insight.type === "success") {
            badgeBg = "bg-emerald-500/10 text-emerald-800 border-emerald-500/20"
            Icon = CheckCircle2
          } else if (insight.type === "warning") {
            badgeBg = "bg-rose-500/10 text-rose-800 border-rose-500/20"
            Icon = AlertTriangle
          } else if (insight.type === "info") {
            badgeBg = "bg-blue-500/10 text-blue-800 border-blue-500/20"
            Icon = Info
          }

          return (
            <div
              key={idx}
              className={`p-4 rounded-2xl border ${badgeBg} space-y-1.5 transition-all hover:scale-[1.01]`}
            >
              <div className="flex items-center gap-2 font-extrabold text-xs sm:text-sm">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{insight.title}</span>
              </div>
              <p className="text-xs leading-relaxed opacity-90 font-medium">
                {insight.message}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
