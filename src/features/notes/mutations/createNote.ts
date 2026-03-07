// src/features/notes/mutations/createNote.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { notesKeys } from "../queries/notesKeys";
import { DEFAULT_NOTE_CONTENT } from "@/constants/defaultNoteContent";

export function useCreateNote() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (title?: string) => {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title || "" }),
      });

      if (!response.ok) {
        throw new Error("Failed to create note");
      }

      return response.json();
    },
    onSuccess: (data) => {
      if (data.note?.id) {
        // 1. Invalidate drafts taaki sidebar refresh ho jaye
        queryClient.invalidateQueries({ queryKey: notesKeys.drafts() });
        
        // 2. CACHE PRIMING: Drive ka wait kiye bina cache me empty note daal do!
        queryClient.setQueryData(notesKeys.detail(data.note.id), {
          ...DEFAULT_NOTE_CONTENT,
          title: data.note.title || "",
        });

        // 3. Redirect user (Ab editor page instantly open hoga)
        router.push(`/dashboard/notes/${data.note.id}`);
      }
    },
  });
}