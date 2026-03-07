// src/app/dashboard/notes/page.tsx

import NotesSidebar from "@/features/notes/components/NotesSidebar";
import NotesList from "@/features/notes/components/NotesList";

export default function NotesPage() {
  return (
    // Height 100% of parent minus any padding, flex for side-by-side layout
    <div className="flex h-full w-full bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <NotesSidebar />
      <NotesList />
    </div>
  );
}