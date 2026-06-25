// src/features/notes/queries/notesQueries.ts

import { useQuery } from "@tanstack/react-query";
import { notesKeys } from "./notesKeys";
import { Note } from "@prisma/client";

// API response type
interface DraftNotesResponse {
  success: boolean;
  notes: Note[];
}

// Ye queries humare components me use hongi notes fetch karne ke liye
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

// Ye query specific note ka content fetch karegi (jo Drive se aayega)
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

// Ye query space ke notes fetch karegi (optional subjectId ke saath)
export function useNotes(subjectId: string | null) {
  return useQuery({
    // Query key dynamic hogi taaki subject change hone par data refresh ho
    queryKey: ["notes", "list", { subjectId }],
    queryFn: async (): Promise<Note[]> => {
      const url = subjectId ? `/api/notes?subjectId=${subjectId}` : `/api/notes`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error("Failed to fetch notes");
      }
      
      const data = await response.json();
      return data.notes;
    },
    // Sirf tabhi fetch karo jab subjectId ho
    enabled: !!subjectId, 
  });
}

export function useAllNotes() {
  return useQuery({
    queryKey: ["notes", "all"],
    queryFn: async (): Promise<Note[]> => {
      const response = await fetch("/api/notes");

      if (!response.ok) {
        throw new Error("Failed to fetch notes");
      }

      const data = await response.json();
      return data.notes;
    },
  });
}
