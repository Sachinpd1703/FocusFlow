"use client"

import { useState, useEffect } from "react"
import Card from "../_components/ui/Card"
import Button from "../_components/ui/Button"

type TimerMode = "study" | "shortBreak" | "longBreak"

const MODE_LIMITS: Record<TimerMode, number> = {
  study: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
}

export default function FocusModePage() {
  const [mode, setMode] = useState<TimerMode>("study")
  const [timeLeft, setTimeLeft] = useState<number>(MODE_LIMITS.study)
  const [isActive, setIsActive] = useState<boolean>(false)

  useEffect(() => {
    setTimeLeft(MODE_LIMITS[mode])
    setIsActive(false)
  }, [mode])

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsActive(false)
      // Optional alarm sound can be added here
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft])

  const toggleTimer = () => setIsActive(!isActive)
  
  const resetTimer = () => {
    setIsActive(false)
    setTimeLeft(MODE_LIMITS[mode])
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const progressPercentage = (timeLeft / MODE_LIMITS[mode]) * 100

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-[#17203A]">Focus Mode</h1>
        <p className="text-sm text-[#64748B]">Activate the Pomodoro timer to focus on your studies without distractions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Timer Card */}
        <Card className="md:col-span-2 bg-white border border-slate-100 hover:shadow-sm cursor-default flex flex-col items-center justify-center p-8">
          {/* Mode Selector */}
          <div className="flex bg-slate-50 border border-slate-200/50 p-1 rounded-xl gap-1.5 mb-8">
            <button
              onClick={() => setMode("study")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                mode === "study"
                  ? "bg-[#5B4BFF] text-white shadow-sm shadow-[#5B4BFF]/20"
                  : "text-[#64748B] hover:text-[#17203A] hover:bg-slate-100/50"
              }`}
            >
              Study Focus
            </button>
            <button
              onClick={() => setMode("shortBreak")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                mode === "shortBreak"
                  ? "bg-[#5B4BFF] text-white shadow-sm shadow-[#5B4BFF]/20"
                  : "text-[#64748B] hover:text-[#17203A] hover:bg-slate-100/50"
              }`}
            >
              Short Break
            </button>
            <button
              onClick={() => setMode("longBreak")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                mode === "longBreak"
                  ? "bg-[#5B4BFF] text-white shadow-sm shadow-[#5B4BFF]/20"
                  : "text-[#64748B] hover:text-[#17203A] hover:bg-slate-100/50"
              }`}
            >
              Long Break
            </button>
          </div>

          {/* Circle Timer countdown representation */}
          <div className="relative w-64 h-64 flex items-center justify-center mb-8">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" stroke="#F1F5F9" strokeWidth="6" fill="transparent" />
              <circle 
                cx="50" 
                cy="50" 
                r="44" 
                stroke="#5B4BFF" 
                strokeWidth="6" 
                fill="transparent" 
                strokeDasharray="276"
                strokeDashoffset={276 - (276 * progressPercentage) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            <div className="text-center">
              <p className="text-5xl font-black text-[#17203A] tracking-tight">{formatTime(timeLeft)}</p>
              <p className="text-xs font-bold text-[#64748B] uppercase tracking-widest mt-2">
                {mode === "study" ? "Focus Session" : "Break Time"}
              </p>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex gap-4">
            <Button onClick={toggleTimer} className="px-8 py-3 font-semibold text-sm w-36">
              {isActive ? "Pause" : "Start"}
            </Button>
            <Button variant="secondary" onClick={resetTimer} className="px-8 py-3 font-semibold text-sm w-36 border border-slate-200">
              Reset
            </Button>
          </div>
        </Card>

        {/* Sidebar Info Card */}
        <Card className="md:col-span-1 bg-white border border-slate-100 hover:shadow-sm cursor-default p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#17203A] mb-3">Focus Tips</h2>
            <div className="space-y-4 text-xs text-[#64748B] leading-relaxed">
              <div className="flex items-start gap-2.5">
                <span className="text-[#5B4BFF] font-bold">1.</span>
                <p>Put your phone out of sight to block social notifications.</p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-[#5B4BFF] font-bold">2.</span>
                <p>Focus on just one specific task during this study window.</p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-[#5B4BFF] font-bold">3.</span>
                <p>After 25 minutes, get up and stretch for a 5-minute break.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <h3 className="text-xs font-bold text-[#17203A] uppercase tracking-wider mb-3">Focus Streaks</h3>
            <div className="flex gap-2">
              {["M", "T", "W", "T", "F"].map((d, idx) => (
                <div key={idx} className="flex-1 text-center py-2 bg-indigo-50/50 border border-indigo-100/50 rounded-lg">
                  <span className="text-[10px] font-bold text-[#5B4BFF]">{d}</span>
                  <div className="w-1.5 h-1.5 bg-[#10B981] rounded-full mx-auto mt-1" />
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
