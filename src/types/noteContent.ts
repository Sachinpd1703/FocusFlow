// src/types/noteContent.ts

export interface NoteBlock {
  id: string;
  type: string;
  content: string;
}

export interface NoteContent {
  version: number;
  title?: string;
  blocks: NoteBlock[];
  updatedAt?: string;
}