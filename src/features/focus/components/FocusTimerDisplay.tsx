"use client"

import { Play, Pause, RotateCcw, SkipForward, Flame, Zap, Timer, Coffee, Moon } from "lucide-react"
import { TimerMode, FocusTheme } from "../types"

interface Props {
  mode: TimerMode
  formattedTime: string
  progressPercentage: number
  isRunning: boolean
  completedSessionsCount: number
  theme: FocusTheme
  onToggleTimer: () => void
  onResetTimer: () => void
  onSkipSession: () => void
  onChangeMode: (mode: TimerMode) => void
}

export default function FocusTimerDisplay({
  mode,
  formattedTime,
  progressPercentage,
  isRunning,
  completedSessionsCount,
  theme,
  onToggleTimer,
  onResetTimer,
  onSkipSession,
  onChangeMode,
}: Props) {
  // SVG Ring Circle Math
  const radius = 120
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (progressPercentage / 100) * circumference

  // Theme-specific colors
  let primaryColor = "from-[#D99A43] to-[#8C5217]"
  let ringStroke = "#D99A43"
  let textColor = "text-[#241C14]"
  let mutedText = "text-[#8C5217]/80"
  let bgPill = "bg-[#FAF6F0]"
  let borderPill = "border-amber-900/15"

  if (theme === "DARK") {
    primaryColor = "from-amber-500 to-amber-700"
    ringStroke = "#F59E0B"
    textColor = "text-amber-100"
    mutedText = "text-amber-300/80"
    bgPill = "bg-stone-900/90"
    borderPill = "border-amber-500/20"
  } else if (theme === "MATCHA") {
    primaryColor = "from-emerald-600 to-teal-800"
    ringStroke = "#059669"
    textColor = "text-emerald-950"
    mutedText = "text-emerald-800/80"
    bgPill = "bg-emerald-50/80"
    borderPill = "border-emerald-900/15"
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-6 sm:space-y-8 w-full max-w-lg mx-auto">
      {/* Mode Switcher Tabs */}
      <div className={`flex items-center gap-1 p-1.5 rounded-2xl border ${bgPill} ${borderPill} shadow-xs w-full max-w-xs sm:max-w-md overflow-x-auto justify-between`}>
        {[
          { id: "POMODORO", label: "Focus 25m", icon: Zap },
          { id: "SHORT_BREAK", label: "Break 5m", icon: Coffee },
          { id: "LONG_BREAK", label: "Rest 15m", icon: Moon },
          { id: "STOPWATCH", label: "Timer", icon: Timer },
        ].map((tab) => {
          const Icon = tab.icon
          const isActive = mode === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onChangeMode(tab.id as TimerMode)}
              className={`flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl transition-all flex-1 ${
                isActive
                  ? `bg-gradient-to-r ${primaryColor} text-white shadow-sm`
                  : `${textColor} hover:bg-black/5`
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Main Animated Timer SVG Ring */}
      <div className="relative flex items-center justify-center">
        <svg className="w-64 h-64 sm:w-80 sm:h-80 transform -rotate-90">
          {/* Background Ring */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className="stroke-black/5"
            strokeWidth="12"
            fill="transparent"
          />
          {/* Animated Progress Ring */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke={ringStroke}
            strokeWidth="12"
            strokeLinecap="round"
            fill="transparent"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset,
              transition: "stroke-dashoffset 0.8s ease-in-out",
            }}
          />
        </svg>

        {/* Center Digital Display */}
        <div className="absolute flex flex-col items-center justify-center text-center space-y-1">
          <span className={`text-4xl sm:text-6xl font-black tracking-tight ${textColor} font-mono`}>
            {formattedTime}
          </span>
          <span className={`text-xs font-extrabold uppercase tracking-widest ${mutedText}`}>
            {mode === "STOPWATCH" ? "Elapsed Time" : isRunning ? "Deep Focus" : "Paused"}
          </span>
          {completedSessionsCount > 0 && (
            <div className="flex items-center gap-1 mt-2 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 text-xs font-bold">
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
              <span>{completedSessionsCount} Sessions Done</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Play / Pause / Control Buttons */}
      <div className="flex items-center gap-4">
        {/* Reset Button */}
        <button
          onClick={onResetTimer}
          className={`p-3.5 rounded-2xl border ${bgPill} ${borderPill} ${textColor} hover:bg-black/5 transition-all shadow-xs active:scale-95`}
          title="Reset Timer"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        {/* Play / Pause Toggle Button */}
        <button
          onClick={onToggleTimer}
          className={`px-8 py-4 rounded-3xl bg-gradient-to-r ${primaryColor} text-white font-extrabold text-lg shadow-lg hover:brightness-105 active:scale-95 transition-all flex items-center gap-3`}
        >
          {isRunning ? (
            <>
              <Pause className="w-6 h-6 fill-white" /> Pause
            </>
          ) : (
            <>
              <Play className="w-6 h-6 fill-white ml-0.5" /> Start Focus
            </>
          )}
        </button>

        {/* Skip Button */}
        <button
          onClick={onSkipSession}
          className={`p-3.5 rounded-2xl border ${bgPill} ${borderPill} ${textColor} hover:bg-black/5 transition-all shadow-xs active:scale-95`}
          title="Skip Session"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
