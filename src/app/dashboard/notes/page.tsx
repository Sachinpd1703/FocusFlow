// src/app/dashboard/notes/page.tsx

import DriveInitGuard from "@/features/workspace/components/DriveInitGuard";
import NotesSidebar from "@/features/notes/components/NotesSidebar";
import NotesList from "@/features/notes/components/NotesList";

export default function NotesPage() {
  return (
    <DriveInitGuard>
      {/* Height 100% of parent minus any padding, flex for side-by-side layout */}
      <div className="flex h-full w-full overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 backdrop-blur-md shadow-[0_30px_80px_-48px_rgba(47,36,24,0.7)]">
        <NotesSidebar />
        <NotesList />
      </div>
    </DriveInitGuard>
  );
}