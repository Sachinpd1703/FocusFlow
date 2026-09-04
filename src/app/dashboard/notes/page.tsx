// src/app/dashboard/notes/page.tsx

import DriveInitGuard from "@/features/workspace/components/DriveInitGuard";
import NotesSidebar from "@/features/notes/components/NotesSidebar";
import NotesList from "@/features/notes/components/NotesList";

export default function NotesPage() {
  return (
    <DriveInitGuard>
      <div className="flex flex-col lg:flex-row h-full w-full min-w-0 overflow-hidden bg-[#FAF6F0]">
        <NotesSidebar />
        <NotesList />
      </div>
    </DriveInitGuard>
  );
}