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

  if (isLoading) return <div className="p-8 text-gray-500 animate-pulse">Loading notes...</div>;
  if (isError) return <div className="p-8 text-red-500">Error loading notes.</div>;
  
  if (!notes || notes.length === 0) {
    return (
      <div className="p-8 flex-1 overflow-y-auto bg-white">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">{viewTitle}</h2>
        <p className="text-gray-500">No notes found here. Create a new note!</p>
      </div>
    );
  }

  return (
    <div className="p-8 flex-1 overflow-y-auto bg-white">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">{viewTitle}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note) => (
          <Link href={`/dashboard/notes/${note.id}`} key={note.id}>
            <div className="border border-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all bg-white cursor-pointer h-full flex flex-col justify-between group">
              <div>
                <h3 className="font-semibold text-lg text-gray-800 mb-2 truncate group-hover:text-blue-600 transition-colors">
                  {note.title || "Untitled Note"}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Last edited: {new Date(note.updatedAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                {note.status === "DRAFT" ? (
                  <span className="text-xs inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-medium">
                    Draft
                  </span>
                ) : (
                  <span className="text-xs inline-block bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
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