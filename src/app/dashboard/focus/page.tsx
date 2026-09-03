"use client"

import { useState, useCallback } from "react"
import FocusTimerDisplay from "@/features/focus/components/FocusTimerDisplay"
import TaskSpotlight from "@/features/focus/components/TaskSpotlight"
import AmbientSoundPlayer from "@/features/focus/components/AmbientSoundPlayer"
import ScratchpadDrawer from "@/features/focus/components/ScratchpadDrawer"
import SessionCompletionModal from "@/features/focus/components/SessionCompletionModal"
import { useFocusTimer } from "@/features/focus/hooks/useFocusTimer"
import { useAmbientSound } from "@/features/focus/hooks/useAmbientSound"
import { FocusTheme, TimerMode } from "@/features/focus/types"
import { Maximize2, Minimize2, Sun, Moon, Leaf, Sparkles } from "lucide-react"

export default function FocusPage() {
  const [theme, setTheme] = useState<FocusTheme>("WARM")
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false)
  const [selectedTaskId, setSelectedTaskId] = useState<string | undefined>(undefined)

  const [modalOpen, setModalOpen] = useState<boolean>(false)
  const [lastDurationMins, setLastDurationMins] = useState<number>(25)

  const handleSessionComplete = useCallback((mode: TimerMode, durationSeconds: number) => {
    setLastDurationMins(Math.max(1, Math.round(durationSeconds / 60)))
    setModalOpen(true)
  }, [])

  const timer = useFocusTimer({
    onSessionComplete: handleSessionComplete,
  })

  const ambient = useAmbientSound()

  // Fullscreen toggle handler
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {})
      setIsFullscreen(true)
    } else {
      document.exitFullscreen().catch(() => {})
      setIsFullscreen(false)
    }
  }

  // Theme styles wrapper
  let bgTheme = "bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#F5EAD9]/50 text-[#241C14]"
  if (theme === "DARK") {
    bgTheme = "bg-gradient-to-b from-stone-950 via-stone-900 to-black text-stone-100"
  } else if (theme === "MATCHA") {
    bgTheme = "bg-gradient-to-b from-emerald-950/20 via-[#F3F8F5] to-emerald-100/30 text-emerald-950"
  }

  return (
    <div className={`min-h-[calc(100vh-4rem)] p-4 sm:p-8 flex flex-col justify-between space-y-6 sm:space-y-8 rounded-3xl transition-colors duration-500 relative overflow-hidden ${bgTheme}`}>
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-black/5 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#D99A43] to-[#8C5217] flex items-center justify-center shadow-xs">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">
              Focus Mode
            </h1>
            <p className="text-xs opacity-75 font-medium hidden sm:block">
              Enter deep work flow state with timers, task spotlight & ambient sounds.
            </p>
          </div>
        </div>

        {/* Theme Picker & Fullscreen Toggle */}
        <div className="flex items-center gap-2">
          {/* Theme Pills */}
          <div className="flex items-center gap-1 bg-black/5 p-1 rounded-2xl">
            <button
              onClick={() => setTheme("WARM")}
              className={`p-1.5 rounded-xl transition-all ${
                theme === "WARM" ? "bg-[#D99A43] text-white shadow-xs" : "opacity-60 hover:opacity-100"
              }`}
              title="Warm Coffee Theme"
            >
              <Sun className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTheme("DARK")}
              className={`p-1.5 rounded-xl transition-all ${
                theme === "DARK" ? "bg-stone-800 text-amber-300 shadow-xs" : "opacity-60 hover:opacity-100"
              }`}
              title="Dark Zen Theme"
            >
              <Moon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTheme("MATCHA")}
              className={`p-1.5 rounded-xl transition-all ${
                theme === "MATCHA" ? "bg-emerald-700 text-white shadow-xs" : "opacity-60 hover:opacity-100"
              }`}
              title="Cozy Matcha Theme"
            >
              <Leaf className="w-4 h-4" />
            </button>
          </div>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="p-2.5 bg-black/5 hover:bg-black/10 rounded-2xl transition-all shrink-0"
            title="Toggle Zen Fullscreen Mode"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Focus Area: Timer Display */}
      <div className="my-auto py-4">
        <FocusTimerDisplay
          mode={timer.mode}
          formattedTime={timer.formattedTime}
          progressPercentage={timer.progressPercentage}
          isRunning={timer.isRunning}
          completedSessionsCount={timer.completedSessionsCount}
          theme={theme}
          onToggleTimer={timer.toggleTimer}
          onResetTimer={timer.resetTimer}
          onSkipSession={timer.skipSession}
          onChangeMode={timer.changeMode}
        />
      </div>

      {/* Bottom Area: Task Spotlight & Ambient Sound Player */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto w-full pt-4">
        <TaskSpotlight
          selectedTaskId={selectedTaskId}
          setSelectedTaskId={setSelectedTaskId}
        />
        <AmbientSoundPlayer
          activeSound={ambient.activeSound}
          volume={ambient.volume}
          onSelectSound={ambient.selectSound}
          onChangeVolume={ambient.changeVolume}
        />
      </div>

      {/* Distraction Scratchpad Drawer */}
      <ScratchpadDrawer />

      {/* Session Completion Celebration Popup */}
      <SessionCompletionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        completedSessionsCount={timer.completedSessionsCount}
        durationMinutes={lastDurationMins}
      />
    </div>
  )
}
