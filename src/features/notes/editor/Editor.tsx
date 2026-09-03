// src/features/notes/editor/Editor.tsx
"use client";

import { useEditor, EditorContent, JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useState } from "react";
import { useNoteContent } from "../queries/notesQueries";
import { NoteContent } from "@/types/noteContent";
import { useAutosave } from "../hooks/useAutosave";
import { useNetwork } from "@/hooks/useNetwork";
import OrganizeModal from "../components/OrganizeModal";
import DeleteNoteModal from "../components/DeleteNoteModal";

// 1. THE INNER COMPONENT (Renders only WHEN data is fully loaded)
function EditorInner({
  noteId,
  initialContent,
}: {
  noteId: string;
  initialContent: NoteContent;
}) {
  const [title, setTitle] = useState(initialContent.title || "");
  const [isOrganizeModalOpen, setIsOrganizeModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Start typing your notes here...",
      }),
    ],
    editorProps: {
      attributes: {
        class: "prose prose-slate sm:prose-lg max-w-none focus:outline-none min-h-[500px] outline-none",
      },
    },
    autofocus: true,
    immediatelyRender: false,
    content: initialContent.blocks && initialContent.blocks.length > 0 
      ? { type: "doc", content: initialContent.blocks as unknown as JSONContent[] } 
      : undefined,
  });

  // Yahan humne Autosave hook laga diya!
  const { saveStatus, markTitleUnsaved } = useAutosave({ noteId, editor, title });
  const isOnline = useNetwork();

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-8 px-3 sm:px-6 lg:px-8 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-amber-900/10 pb-4 bg-[#FFFDF9]/60 p-4 sm:p-5 rounded-3xl border">
        <input
          type="text"
          placeholder="Untitled Note"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            markTitleUnsaved();
          }}
          className="text-2xl sm:text-4xl font-extrabold text-[#241C14] border-none outline-none w-full bg-transparent placeholder-[#8C5217]/40"
        />
        
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          {/* Dynamic Save Status Indicator */}
          <div className="flex items-center text-xs sm:text-sm font-extrabold shrink-0 whitespace-nowrap">
            {!isOnline ? (
              <div className="flex items-center gap-1.5 px-3 py-1 bg-[#FDF4EE] text-[#B85B28] rounded-full border border-amber-900/10 animate-pulse">
                <span className="w-2 h-2 bg-[#B85B28] rounded-full shrink-0"></span>
                <span>Offline</span>
              </div>
            ) : saveStatus === "Unsaved" ? (
              <div className="flex items-center gap-1.5 px-3 py-1 bg-[#FFF8EE] text-[#8C5217] rounded-full border border-amber-900/10">
                <span className="w-2 h-2 bg-[#8C5217] rounded-full animate-pulse shrink-0"></span>
                <span>Unsaved</span>
              </div>
            ) : saveStatus === "Saving..." ? (
              <div className="flex items-center gap-1.5 text-[#8C5217]/70 px-3 py-1">
                <svg className="animate-spin h-3.5 w-3.5 text-[#8C5217] shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Saving...</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-[#2D6A4F] bg-[#E1EFE1] border border-emerald-900/10 px-3 py-1 rounded-full">
                <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Saved</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOrganizeModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-[#9E6524] to-[#754415] hover:from-[#8B561D] hover:to-[#64380E] rounded-xl shadow-md shadow-amber-900/15 transition-all"
            >
              Organize
            </button>

            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="p-2 text-[#B85B28] bg-[#FDF4EE] hover:bg-[#F7E2D3] border border-amber-900/10 rounded-xl transition-colors"
              title="Delete Note"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      <div 
        onClick={() => editor?.commands.focus()}
        className="bg-[#FFFDF9] border border-amber-900/10 rounded-3xl p-5 sm:p-8 shadow-xs text-[#241C14] flex-1 overflow-y-auto cursor-text"
      >
        <EditorContent editor={editor} />
      </div>

      <OrganizeModal 
        noteId={noteId} 
        isOpen={isOrganizeModalOpen} 
        onClose={() => setIsOrganizeModalOpen(false)} 
      />
      
      <DeleteNoteModal 
        noteId={noteId} 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
      />
    </div>
  );
}

// 2. THE WRAPPER COMPONENT (Handles fetching and loading states)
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
