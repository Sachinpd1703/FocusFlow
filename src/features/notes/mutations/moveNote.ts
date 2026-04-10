// src/features/notes/mutations/moveNote.ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { organizeNote } from "../api/organizeNote";
import { notesKeys } from "../queries/notesKeys";

export function useMoveNote(noteId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    // TypeScript parameters ko directly infer karega
    mutationFn: (payload: Parameters<typeof organizeNote>[1]) => organizeNote(noteId, payload),
    onSuccess: () => {
      // Move hone ke baad poore notes cache ko refresh karenge
      queryClient.invalidateQueries({ queryKey: notesKeys.all });
    },
  });
}