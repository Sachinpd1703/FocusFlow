"use client"

import { Flame, CheckCircle2, Trophy, Sparkles, X } from "lucide-react"

interface Props {
  isOpen: boolean
  onClose: () => void
  completedSessionsCount: number
  durationMinutes: number
}

export default function SessionCompletionModal({
  isOpen,
  onClose,
  completedSessionsCount,
  durationMinutes,
}: Props) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#FAF6F0] border border-amber-900/20 rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl text-center space-y-5 relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-[#8C5217] hover:bg-black/5 rounded-xl transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[#D99A43] to-[#8C5217] flex items-center justify-center mx-auto shadow-md">
          <Trophy className="w-8 h-8 text-white" />
        </div>

        <div className="space-y-1">
          <h3 className="text-xl font-extrabold text-[#241C14]">
            Focus Block Complete! 🎉
          </h3>
          <p className="text-xs font-semibold text-[#8C5217]/80">
            Great job! You logged {durationMinutes} minutes of deep focus.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#F5EAD9]/60 border border-amber-900/10 flex items-center justify-center gap-2 text-xs font-extrabold text-[#241C14]">
          <Flame className="w-4 h-4 fill-amber-500 text-amber-600" />
          <span>Total Sessions Today: {completedSessionsCount}</span>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-gradient-to-r from-[#D99A43] to-[#8C5217] text-white font-extrabold text-xs rounded-xl shadow-xs hover:opacity-95 transition-opacity"
        >
          Continue Workspace
        </button>
      </div>
    </div>
  )
}
