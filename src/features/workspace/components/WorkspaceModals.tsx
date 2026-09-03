// src/features/workspace/components/WorkspaceModals.tsx
"use client";

import { useState } from "react";
import { useCreateSubject, useCreateChapter } from "../mutations/workspaceMutations";
import { BookOpen, Layers, X } from "lucide-react";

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#241C14]/40 backdrop-blur-sm p-4">
      <div className="bg-[#FFFDF9] border border-amber-900/15 rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F5EAD9] border border-amber-900/10 flex items-center justify-center text-[#8C5217]">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-xl font-extrabold text-[#241C14]">Create New Subject</h3>
          </div>
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-full bg-[#F5EAD9]/60 hover:bg-[#F5EAD9] text-[#241C14] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="e.g., Data Structures & Algorithms"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-amber-900/15 bg-[#FFFDF9] rounded-xl px-4 py-3 text-sm text-[#241C14] font-medium placeholder-[#8C5217]/50 focus:ring-2 focus:ring-amber-600 focus:outline-none mb-6"
            autoFocus
          />
          <div className="flex justify-end gap-3">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2.5 text-sm font-bold text-[#574C40] hover:bg-[#F5EAD9] rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isPending || !name.trim()} 
              className="px-5 py-2.5 text-sm text-white font-bold bg-gradient-to-r from-[#9E6524] to-[#754415] hover:from-[#8B561D] hover:to-[#64380E] rounded-xl shadow-md shadow-amber-900/15 transition-all disabled:opacity-50"
            >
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#241C14]/40 backdrop-blur-sm p-4">
      <div className="bg-[#FFFDF9] border border-amber-900/15 rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F5EAD9] border border-amber-900/10 flex items-center justify-center text-[#8C5217]">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-xl font-extrabold text-[#241C14]">Create New Chapter</h3>
          </div>
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-full bg-[#F5EAD9]/60 hover:bg-[#F5EAD9] text-[#241C14] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="e.g., Module 2: Binary Trees & Graphs"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-amber-900/15 bg-[#FFFDF9] rounded-xl px-4 py-3 text-sm text-[#241C14] font-medium placeholder-[#8C5217]/50 focus:ring-2 focus:ring-amber-600 focus:outline-none mb-6"
            autoFocus
          />
          <div className="flex justify-end gap-3">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2.5 text-sm font-bold text-[#574C40] hover:bg-[#F5EAD9] rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isPending || !name.trim()} 
              className="px-5 py-2.5 text-sm text-white font-bold bg-gradient-to-r from-[#9E6524] to-[#754415] hover:from-[#8B561D] hover:to-[#64380E] rounded-xl shadow-md shadow-amber-900/15 transition-all disabled:opacity-50"
            >
              {isPending ? "Creating..." : "Create Chapter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}