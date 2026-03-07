// src/features/notes/components/NotesList.tsx
"use client";

import { useDraftNotes } from "../queries/notesQueries";

export default function NotesList() {
  const { data: drafts, isLoading, isError } = useDraftNotes();

  if (isLoading) return <div className="p-8 text-gray-500">Loading drafts...</div>;
  if (isError) return <div className="p-8 text-red-500">Error loading notes.</div>;
  if (!drafts || drafts.length === 0) return <div className="p-8 text-gray-500">No drafts found. Create a new note!</div>;

  return (
    <div className="p-8 flex-1 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Drafts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {drafts.map((note) => (
          <div key={note.id} className="border border-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow bg-white cursor-pointer">
            <h3 className="font-semibold text-lg text-gray-800 mb-2 truncate">
              {note.title || "Untitled Note"}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Last edited: {new Date(note.updatedAt).toLocaleDateString()}
            </p>
            <div className="text-xs inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-medium">
              Draft
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}