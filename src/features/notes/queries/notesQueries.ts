// src/features/notes/queries/notesQueries.ts

import { useQuery } from "@tanstack/react-query";
import { notesKeys } from "./notesKeys";
import { Note } from "@prisma/client";

// API response type
interface DraftNotesResponse {
  success: boolean;
  notes: Note[];
}

export function useDraftNotes() {
  return useQuery({
    queryKey: notesKeys.drafts(),
    queryFn: async (): Promise<Note[]> => {
      const response = await fetch("/api/notes/drafts");
      if (!response.ok) {
        throw new Error("Failed to fetch drafts");
      }
      const data: DraftNotesResponse = await response.json();
      return data.notes;
    },
  });
}

export function useNoteContent(noteId: string) {
  return useQuery({
    queryKey: notesKeys.detail(noteId),
    queryFn: async () => {
      const response = await fetch(`/api/notes/${noteId}/content`);
      if (!response.ok) {
        throw new Error("Failed to fetch note content");
      }
      const data = await response.json();
      return data.content; // Ye Drive se aaya hua { version: 1, blocks: [] } dega
    },
    // Note: Agar noteId nahi hai toh ye query nahi chalegi
    enabled: !!noteId, 
  });
}