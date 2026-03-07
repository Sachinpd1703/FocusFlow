// src/features/notes/components/NotesSidebar.tsx
"use client";

import Link from "next/link";
import NewNoteButton from "./NewNoteButton";

export default function NotesSidebar() {
  return (
    <aside className="w-64 border-r border-gray-200 h-full p-4 flex flex-col gap-6 bg-gray-50/50">
      
      {/* Naya Create Note Button Yahan Aayega */}
      <div>
        <NewNoteButton />
      </div>

      <div>
        <div className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-2">
          My Spaces
        </div>
        <nav className="flex flex-col gap-1">
          <Link href="/dashboard/notes?space=academic" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md hover:bg-blue-50 transition-colors text-sm font-medium">
            📚 Academic
          </Link>
          <Link href="/dashboard/notes?space=project" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md hover:bg-blue-50 transition-colors text-sm font-medium">
            🚀 Project
          </Link>
        </nav>
      </div>

      <div>
        <div className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-2">
          Quick Views
        </div>
        <nav className="flex flex-col gap-1">
          <Link href="/dashboard/notes?view=drafts" className="text-gray-900 px-3 py-2 rounded-md bg-white shadow-sm border border-gray-200 text-sm font-medium flex items-center justify-between">
            <span>📝 Drafts</span>
          </Link>
        </nav>
      </div>

    </aside>
  );
}