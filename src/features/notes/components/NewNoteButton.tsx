// src/features/notes/components/NewNoteButton.tsx
"use client";

import { useCreateNote } from "../mutations/createNote";

export default function NewNoteButton() {
  const { mutate, isPending } = useCreateNote();

  return (
    <button
      onClick={() => mutate("Untitled Note")}
      disabled={isPending}
      className={`w-full flex justify-center items-center py-2.5 px-4 rounded-xl font-bold text-white transition-all shadow-md shadow-amber-900/15 ${
        isPending 
          ? "bg-amber-800/50 cursor-not-allowed opacity-70" 
          : "bg-gradient-to-r from-[#9E6524] to-[#754415] hover:from-[#8B561D] hover:to-[#64380E] hover:shadow-lg active:scale-95"
      }`}
    >
      {isPending ? (
        <span className="animate-pulse">Creating...</span>
      ) : (
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Note
        </span>
      )}
    </button>
  );
}