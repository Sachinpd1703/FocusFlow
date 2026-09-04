"use client"

import { useState } from "react"
import { StickyNote, ChevronRight, Save, Check } from "lucide-react"
import { useCreateNote } from "@/features/notes/mutations/createNote"

export default function ScratchpadDrawer() {
  const [isOpen, setIsOpen] = useState(false)
  const [scratchText, setScratchText] = useState("")
  const [isSaved, setIsSaved] = useState(false)

  const { mutate: createNote, isPending } = useCreateNote()

  const handleSaveAsDraft = () => {
    if (!scratchText.trim()) return
    const title = scratchText.trim().split("\n")[0].slice(0, 30) || "Focus Scratchpad"
    createNote(title)
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 2000)
  }

  return (
    <div className="fixed right-4 bottom-4 z-40">
      {isOpen ? (
        <div className="w-80 sm:w-96 bg-[#FAF6F0] border border-amber-900/20 rounded-3xl p-4 shadow-2xl space-y-3 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between border-b border-amber-900/10 pb-2">
            <div className="flex items-center gap-2">
              <StickyNote className="w-4 h-4 text-[#D99A43]" />
              <span className="text-xs font-extrabold text-[#241C14]">
                Focus Scratchpad (Distraction Log)
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-[#8C5217] hover:bg-black/5 rounded-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <textarea
            value={scratchText}
            onChange={(e) => setScratchText(e.target.value)}
            placeholder="Jot down quick thoughts, ideas, or distractions to deal with later..."
            className="w-full h-32 bg-[#F5EAD9]/50 border border-amber-900/10 rounded-2xl p-3 text-xs font-medium text-[#241C14] placeholder-[#8C5217]/50 focus:outline-none resize-none"
          />

          <div className="flex items-center justify-between pt-1">
            <span className="text-[10px] text-[#8C5217]/70 font-semibold">
              {scratchText.length} characters
            </span>

            <button
              onClick={handleSaveAsDraft}
              disabled={!scratchText.trim() || isPending}
              className="px-3.5 py-1.5 bg-gradient-to-r from-[#D99A43] to-[#8C5217] text-white font-bold text-xs rounded-xl shadow-xs hover:opacity-90 disabled:opacity-40 transition-all flex items-center gap-1.5"
            >
              {isSaved ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Saved!
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" /> Save as Note
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-3 bg-[#FAF6F0] hover:bg-[#F5EAD9] border border-amber-900/20 text-[#8C5217] font-extrabold text-xs rounded-full shadow-lg transition-all flex items-center gap-2 active:scale-95"
        >
          <StickyNote className="w-4 h-4 text-[#D99A43]" />
          <span>Distraction Scratchpad</span>
        </button>
      )}
    </div>
  )
}
