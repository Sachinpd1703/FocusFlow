// src/features/notes/api/organizeNote.ts

export async function organizeNote(
  noteId: string,
  payload: { spaceId?: string; subjectId?: string; chapterId?: string; targetDriveFolderId?: string }
) {
  const response = await fetch(`/api/notes/${noteId}/organize`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to organize note");
  }

  return response.json();
}