// src/features/workspace/components/WorkspaceModals.tsx
"use client";

import { useState } from "react";
import { useCreateSubject, useCreateChapter } from "../mutations/workspaceMutations";

// --- SUBJECT MODAL ---
export function CreateSubjectModal({ 
  isOpen, onClose, spaceId 
}: { 
  isOpen: boolean; onClose: () => void; spaceId: string 
}) {
  const [name, setName] = useState("");
  const { mutate: createSubject, isPending } = useCreateSubject();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    createSubject(
      { name, spaceId },
      {
        onSuccess: () => {
          setName("");
          onClose();
        },
        onError: (err) => alert("Error: " + err.message),
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Create New Subject</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="e.g., Data Structures"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none mb-6 text-gray-800"
            autoFocus
          />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button type="submit" disabled={isPending || !name.trim()} className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg disabled:bg-blue-400">
              {isPending ? "Creating..." : "Create Subject"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// --- CHAPTER MODAL ---
export function CreateChapterModal({ 
  isOpen, onClose, subjectId 
}: { 
  isOpen: boolean; onClose: () => void; subjectId: string 
}) {
  const [name, setName] = useState("");
  const { mutate: createChapter, isPending } = useCreateChapter();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    createChapter(
      { name, subjectId },
      {
        onSuccess: () => {
          setName("");
          onClose();
        },
        onError: (err) => alert("Error: " + err.message),
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Create New Chapter</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="e.g., Module 2: Syntax Analysis"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none mb-6 text-gray-800"
            autoFocus
          />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button type="submit" disabled={isPending || !name.trim()} className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg disabled:bg-blue-400">
              {isPending ? "Creating..." : "Create Chapter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}