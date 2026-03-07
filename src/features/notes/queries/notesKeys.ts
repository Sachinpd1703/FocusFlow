// src/features/notes/queries/notesKeys.ts

export const notesKeys = {
  all: ["notes"] as const,
  drafts: () => [...notesKeys.all, "drafts"] as const,
  spaces: () => ["spaces"] as const,
  subjects: (spaceId: string) => ["subjects", spaceId] as const,
  chapters: (subjectId: string) => ["chapters", subjectId] as const,
  list: (chapterId: string) => [...notesKeys.all, "chapter", chapterId] as const,
  detail: (noteId: string) => [...notesKeys.all, "detail", noteId] as const,
};