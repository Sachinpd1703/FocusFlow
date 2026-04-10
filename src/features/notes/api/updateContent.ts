// src/features/notes/api/updateContent.ts

import { NoteContent } from "@/types/noteContent";

export async function updateNoteContent(noteId: string, content: NoteContent) {
  const response = await fetch(`/api/notes/${noteId}/content`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(content),
  });

  if (!response.ok) {
    throw new Error("Failed to save note");
  }

  return response.json();
}