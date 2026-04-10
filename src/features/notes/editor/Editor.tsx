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

// 1️ - THE INNER COMPONENT (Renders only WHEN data is fully loaded)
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
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 h-full flex flex-col">
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
        <input
          type="text"
          placeholder="Untitled Note"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value); // React ko update karo
            markTitleUnsaved(); // Autosave timer ko trigger karo
          }}
          className="text-4xl font-bold text-gray-900 border-none outline-none w-full bg-transparent placeholder-gray-300"
        />
        
        <div className="flex items-center gap-4">
        {/* Dynamic Save Status Indicator */}
        <div className="flex items-center text-sm font-medium mr-2 shrink-0 whitespace-nowrap">
          {!isOnline ? (
            <div className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 rounded-full animate-pulse">
              <span className="w-2 h-2 bg-red-600 rounded-full shrink-0"></span>
              <span>Offline - Do not close tab!</span>
            </div>
          ) : saveStatus === "Unsaved" ? (
            <div className="flex items-center gap-1.5 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full">
              <span className="w-2 h-2 bg-yellow-600 rounded-full animate-pulse shrink-0"></span>
              <span>Unsaved</span>
            </div>
          ) : saveStatus === "Saving..." ? (
            <div className="flex items-center gap-1.5 text-gray-500 px-3 py-1">
              <svg className="animate-spin h-4 w-4 text-gray-400 shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Saving...</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-emerald-600 px-3 py-1">
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Saved to Drive</span>
            </div>
          )}
        </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOrganizeModalOpen(true)}
              className="px-4 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
            >
              Organize
            </button>

            {/* NAYA DELETE BUTTON */}
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="p-1.5 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
              title="Delete Note"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      <div className="text-gray-800 flex-1 overflow-y-auto">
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

// 2️ - THE WRAPPER COMPONENT (Handles fetching and loading states)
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
