// src/features/notes/mutations/updateNote.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateNoteContent } from "../api/updateContent";
import { notesKeys } from "../queries/notesKeys";
import { NoteContent } from "@/types/noteContent";

export function useUpdateNote(noteId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: NoteContent) => updateNoteContent(noteId, content),
    //  Background Retry Logic
    retry: 3, // 3 baar try karega fail hone par
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000), // Exponential backoff (1s, 2s, 4s...)
    onSuccess: () => {
      // 1. Sidebar drafts list ko refresh karo (taaki naya title / date dikhe)
      queryClient.invalidateQueries({ queryKey: notesKeys.drafts() });
      
      // 2. Is specific note ki details ko bhi cache me fresh mark karo
      queryClient.invalidateQueries({ queryKey: notesKeys.detail(noteId) });
    },
  });
}