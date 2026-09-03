// src/features/notes/components/NotesList.tsx
"use client";

import { useSearchParams } from "next/navigation";
import { useDraftNotes, useNotes } from "../queries/notesQueries";
import Link from "next/link";
import { Suspense } from "react";

function NotesListContent() {
  const searchParams = useSearchParams();
  const subjectId = searchParams.get("subjectId");
  
  const isSubjectView = !!subjectId;

  const { data: draftsData, isLoading: isLoadingDrafts, isError: isDraftsError } = useDraftNotes();
  const { data: subjectNotesData, isLoading: isLoadingSubjectNotes, isError: isSubjectNotesError } = useNotes(subjectId);

  const isLoading = isSubjectView ? isLoadingSubjectNotes : isLoadingDrafts;
  const isError = isSubjectView ? isSubjectNotesError : isDraftsError;
  const notes = isSubjectView ? subjectNotesData : draftsData;

  const viewTitle = isSubjectView ? "Subject Notes" : "Your Drafts";

  if (isLoading) return <div className="p-6 sm:p-8 text-[#8C5217]/60 font-semibold animate-pulse">Loading notes...</div>;
  if (isError) return <div className="p-6 sm:p-8 text-[#B85B28] font-bold">Error loading notes.</div>;
  
  if (!notes || notes.length === 0) {
    return (
      <div className="p-6 sm:p-8 flex-1 w-full min-w-0 overflow-y-auto bg-[#FAF6F0]">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-[#241C14]">{viewTitle}</h2>
        <p className="text-sm font-semibold text-[#574C40]">No notes found in this view. Click &quot;Create Note&quot; to start!</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 flex-1 w-full min-w-0 overflow-y-auto bg-[#FAF6F0]">
      <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 text-[#241C14]">{viewTitle}</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {notes.map((note) => (
          <Link href={`/dashboard/notes/${note.id}`} key={note.id}>
            <div className="bg-[#FFFDF9] border border-amber-900/10 rounded-2xl p-5 shadow-xs hover:shadow-md hover:border-amber-900/25 transition-all cursor-pointer h-full flex flex-col justify-between group">
              <div>
                <h3 className="font-extrabold text-base text-[#241C14] mb-1.5 truncate group-hover:text-[#8C5217] transition-colors">
                  {note.title || "Untitled Note"}
                </h3>
                <p className="text-xs font-semibold text-[#8C5217]/70 mb-4">
                  Last edited {new Date(note.updatedAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                {note.status === "DRAFT" ? (
                  <span className="inline-block bg-[#F5EAD9] border border-amber-900/10 text-[#8C5217] px-3 py-1 rounded-full text-xs font-extrabold">
                    Draft
                  </span>
                ) : (
                  <span className="inline-block bg-[#E1EFE1] border border-emerald-900/10 text-[#2D6A4F] px-3 py-1 rounded-full text-xs font-extrabold">
                    Organized
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function NotesList() {
  return (
    <Suspense fallback={<div className="p-8 text-gray-500 animate-pulse">Loading list...</div>}>
      <NotesListContent />
    </Suspense>
  );
}