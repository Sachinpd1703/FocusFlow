// src/features/notes/editor/Editor.tsx
"use client";

import { useEditor, EditorContent, JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useState } from "react";
import { useNoteContent } from "../queries/notesQueries";
import { useUpdateNote } from "../mutations/updateNote";
import { NoteContent, NoteBlock } from "@/types/noteContent";

// 1️⃣ THE INNER COMPONENT (Renders only WHEN data is fully loaded)
function EditorInner({
  noteId,
  initialContent,
}: {
  noteId: string;
  initialContent: NoteContent;
}) {
  const { mutate: saveNote, isPending: isSaving } = useUpdateNote(noteId);

  // No useEffect needed! We initialize state directly from the loaded props.
  const [title, setTitle] = useState(initialContent.title || "");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Start typing your notes here...",
      }),
    ],
    editorProps: {
      attributes: {
        class:
          "prose prose-slate sm:prose-lg max-w-none focus:outline-none min-h-[500px] outline-none",
      },
    },
    autofocus: true,
    immediatelyRender: false,
    // TipTap directly supports setting initial content on initialization!
    content:
      initialContent.blocks && initialContent.blocks.length > 0
        ? {
            type: "doc",
            content: initialContent.blocks as unknown as JSONContent[],
          }
        : undefined,
  });

  // 🔥 Manual Save Function
  const handleSave = () => {
    if (!editor) return;

    const json = editor.getJSON();
    // Replaced 'any' with proper TS bridging (unknown -> Target Type)
    const blocks = (json.content || []) as unknown as NoteBlock[];

    saveNote({
      version: 1,
      title: title,
      blocks: blocks,
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 h-full flex flex-col">
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
        <input
          type="text"
          placeholder="Untitled Note"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-4xl font-bold text-gray-900 border-none outline-none w-full bg-transparent placeholder-gray-300"
        />

        <button
          onClick={handleSave}
          disabled={isSaving}
          className={`ml-4 px-5 py-2 rounded-lg font-medium text-white whitespace-nowrap transition-all shadow-sm ${
            isSaving
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 active:scale-95"
          }`}
        >
          {isSaving ? "Saving..." : "💾 Save Note"}
        </button>
      </div>

      <div className="text-gray-800 flex-1 overflow-y-auto">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

// 2️⃣ THE WRAPPER COMPONENT (Handles fetching and loading states)
export default function Editor({ noteId }: { noteId: string }) {
  const { data: noteContent, isLoading, isError } = useNoteContent(noteId);

  if (isLoading)
    return (
      <div className="p-10 text-gray-400 animate-pulse">Loading editor...</div>
    );
  if (isError || !noteContent)
    return (
      <div className="p-10 text-red-500">
        Failed to load note from Google Drive.
      </div>
    );

  // Render Inner component only when noteContent is fully ready
  return <EditorInner noteId={noteId} initialContent={noteContent} />;
}
