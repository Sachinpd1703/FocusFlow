// src/features/notes/mutations/deleteNote.ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notesKeys } from "../queries/notesKeys";

export function useDeleteNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (noteId: string) => {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to delete note");
      }

      return response.json();
    },
    onSuccess: () => {
      // Delete hone ke baad cache refresh karo taaki list update ho jaye
      queryClient.invalidateQueries({ queryKey: notesKeys.all });
    },
  });
}