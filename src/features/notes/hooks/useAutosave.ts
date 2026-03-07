// src/features/notes/hooks/useAutosave.ts
"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useUpdateNote } from "../mutations/updateNote";
import { Editor } from "@tiptap/react";
import { NoteBlock } from "@/types/noteContent";

export function useAutosave({
  noteId,
  editor,
  title,
}: {
  noteId: string;
  editor: Editor | null;
  title: string;
}) {
  const { mutate: saveNote } = useUpdateNote(noteId);
  const [saveStatus, setSaveStatus] = useState<"Saved" | "Saving..." | "Unsaved">("Saved");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 1️ - Title ko ref me save karenge
  const latestTitle = useRef(title);
  useEffect(() => {
    latestTitle.current = title;
  }, [title]);

  const triggerSave = useCallback(() => {
    if (!editor) return;

    setSaveStatus("Saving...");
    const json = editor.getJSON();
    
    // TipTap ke JSONContent ko pehle unknown banaya, fir apne strict NoteBlock me cast kiya
    const blocks = (json.content || []) as unknown as NoteBlock[];

    saveNote(
      { version: 1, title: latestTitle.current, blocks },
      {
        onSuccess: () => setSaveStatus("Saved"),
        onError: () => setSaveStatus("Unsaved"),
      }
    );
  }, [editor, saveNote]);

  // 2️ - TipTap Editor ke changes ko sunne ke liye
  useEffect(() => {
    if (!editor) return;

    const handleEditorUpdate = () => {
      setSaveStatus("Unsaved");
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        triggerSave();
      }, 2000);
    };

    editor.on("update", handleEditorUpdate);
    return () => {
      editor.off("update", handleEditorUpdate);
    };
  }, [editor, triggerSave]);

  // 3️ - Naya function jo Input box (Title) ke liye hai
  const markTitleUnsaved = useCallback(() => {
    setSaveStatus("Unsaved");
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      triggerSave();
    }, 2000);
  }, [triggerSave]);

  return { saveStatus, markTitleUnsaved };
}