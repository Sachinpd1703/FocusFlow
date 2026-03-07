// src/features/notes/components/NewNoteButton.tsx
"use client";

import { useCreateNote } from "../mutations/createNote";

export default function NewNoteButton() {
  const { mutate, isPending } = useCreateNote();

  return (
    <button
      onClick={() => mutate("Untitled Note")}
      disabled={isPending}
      className={`w-full flex justify-center items-center py-2 px-4 rounded-lg font-medium text-white transition-all shadow-sm ${
        isPending 
          ? "bg-blue-400 cursor-not-allowed" 
          : "bg-blue-600 hover:bg-blue-700 active:scale-95"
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