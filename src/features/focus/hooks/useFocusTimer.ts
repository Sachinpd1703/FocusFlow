"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { TimerMode, TIMER_PRESETS } from "../types"

interface UseFocusTimerProps {
  onSessionComplete?: (mode: TimerMode, durationSeconds: number) => void
}

export function useFocusTimer({ onSessionComplete }: UseFocusTimerProps = {}) {
  const [mode, setMode] = useState<TimerMode>("POMODORO")
  const [timeLeft, setTimeLeft] = useState<number>(TIMER_PRESETS.POMODORO)
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const [completedSessionsCount, setCompletedSessionsCount] = useState<number>(0)

  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef<number | null>(null)
  const elapsedTimeRef = useRef<number>(0)

  // Web Audio API Chime Synthesizer (No external audio file required!)
  const playChime = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return
      const ctx = new AudioCtx()
      
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = "sine"
      osc.frequency.setValueAtTime(523.25, now) // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15) // E5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.3) // G5
      osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.5) // C6

      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(0.3, now + 0.05)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 1.2)
    } catch (e) {
      console.warn("Could not play audio chime", e)
    }
  }, [])

  // Timer Tick Handler
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        if (mode === "STOPWATCH") {
          setTimeLeft((prev) => prev + 1)
          elapsedTimeRef.current += 1
        } else {
          setTimeLeft((prev) => {
            if (prev <= 1) {
              // Timer Finished!
              setIsRunning(false)
              playChime()
              const duration = TIMER_PRESETS[mode]
              if (mode === "POMODORO") {
                setCompletedSessionsCount((c) => c + 1)
              }
              if (onSessionComplete) {
                onSessionComplete(mode, duration)
              }
              return 0
            }
            return prev - 1
          })
        }
      }, 1000)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isRunning, mode, onSessionComplete, playChime])

  // Change Timer Mode
  const changeMode = useCallback((newMode: TimerMode) => {
    setIsRunning(false)
    setMode(newMode)
    if (newMode === "STOPWATCH") {
      setTimeLeft(0)
    } else {
      setTimeLeft(TIMER_PRESETS[newMode])
    }
  }, [])

  // Play / Pause Toggle
  const toggleTimer = useCallback(() => {
    setIsRunning((prev) => !prev)
  }, [])

  // Reset Timer
  const resetTimer = useCallback(() => {
    setIsRunning(false)
    if (mode === "STOPWATCH") {
      setTimeLeft(0)
    } else {
      setTimeLeft(TIMER_PRESETS[mode])
    }
  }, [mode])

  // Skip Current Session
  const skipSession = useCallback(() => {
    setIsRunning(false)
    if (mode === "POMODORO") {
      changeMode("SHORT_BREAK")
    } else if (mode === "SHORT_BREAK" || mode === "LONG_BREAK") {
      changeMode("POMODORO")
    }
  }, [mode, changeMode])

  // Format MM:SS or HH:MM:SS
  const formatTime = useCallback((seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hrs > 0) {
      return `${hrs.toString().padStart(2, "0")}:${mins
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }, [])

  // Calculate Progress Percentage for SVG Circle (0 to 100)
  const getProgressPercentage = useCallback(() => {
    if (mode === "STOPWATCH") {
      return ((timeLeft % 60) / 60) * 100
    }
    const total = TIMER_PRESETS[mode]
    if (total === 0) return 0
    return Math.min(100, Math.max(0, ((total - timeLeft) / total) * 100))
  }, [mode, timeLeft])

  return {
    mode,
    timeLeft,
    isRunning,
    completedSessionsCount,
    formattedTime: formatTime(timeLeft),
    progressPercentage: getProgressPercentage(),
    changeMode,
    toggleTimer,
    resetTimer,
    skipSession,
  }
}
