// src/features/notes/components/OrganizeModal.tsx
"use client";

import { useState } from "react";
import { useMoveNote } from "../mutations/moveNote";
import { useWorkspace } from "../workspace/queries/workspaceQueries";
import { FolderKanban, BookOpen, Layers, X, Plus } from "lucide-react";
import Link from "next/link";

interface OrganizeModalProps {
  noteId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function OrganizeModal({ noteId, isOpen, onClose }: OrganizeModalProps) {
  const { mutate: moveNote, isPending: isMoving } = useMoveNote(noteId);
  const { data: workspace, isLoading: isLoadingWorkspace } = useWorkspace();
  
  // States for selected IDs
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("");
  const [selectedChapterId, setSelectedChapterId] = useState<string>("");

  if (!isOpen) return null;

  // Flatten subjects for clean selection
  const allSubjects = workspace?.flatMap((space) => 
    space.subjects.map((subject) => ({
      ...subject,
      spaceName: space.name,
      spaceId: space.id,
    }))
  ) ?? [];

  const handleOrganize = () => {
    if (!selectedSubjectId) {
      alert("Please select a subject first.");
      return;
    }

    const targetSubject = allSubjects.find((s) => s.id === selectedSubjectId);

    moveNote(
      { 
        spaceId: targetSubject?.spaceId,
        subjectId: selectedSubjectId,
        chapterId: selectedChapterId || undefined 
      },
      {
        onSuccess: () => {
          onClose();
        },
        onError: (err) => {
          alert("Error: " + err.message);
        }
      }
    );
  };

  const selectedSubject = allSubjects.find((sub) => sub.id === selectedSubjectId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#241C14]/40 backdrop-blur-sm p-4 pointer-events-auto">
      <div className="bg-[#FFFDF9] border border-amber-900/15 rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 transform transition-all pointer-events-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#F5EAD9] border border-amber-900/10 flex items-center justify-center text-[#8C5217]">
              <FolderKanban className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#241C14]">Organize Note</h3>
              <p className="text-xs font-semibold text-[#8C5217]/70">Move draft to a Subject or Chapter</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-full bg-[#F5EAD9]/60 hover:bg-[#F5EAD9] text-[#241C14] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isLoadingWorkspace ? (
          <div className="text-xs font-semibold text-[#8C5217]/60 my-6 animate-pulse text-center">Loading workspace subjects...</div>
        ) : allSubjects.length === 0 ? (
          <div className="my-6 rounded-2xl bg-[#F5EAD9]/40 border border-dashed border-amber-900/20 p-5 text-center">
            <BookOpen className="w-6 h-6 text-[#8C5217] mx-auto mb-2 opacity-70" />
            <p className="text-xs font-bold text-[#241C14] mb-1">No subjects created yet</p>
            <p className="text-xs text-[#8C5217]/80 mb-4">Create a subject in your Workspace first to organize your study notes.</p>
            <Link
              href="/dashboard/workspace"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs font-bold bg-gradient-to-r from-[#9E6524] to-[#754415] text-white px-4 py-2 rounded-xl shadow-xs hover:from-[#8B561D] hover:to-[#64380E]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Go to Workspace</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-5 my-6">
            {/* SUBJECT DROPDOWN */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#8C5217] mb-2">
                Select Subject
              </label>
              <select 
                value={selectedSubjectId}
                onChange={(e) => {
                  setSelectedSubjectId(e.target.value);
                  setSelectedChapterId("");
                }}
                title="Select a subject for your note"
                className="w-full rounded-xl border border-amber-900/15 bg-[#FFFDF9] px-4 py-3 text-sm text-[#241C14] font-extrabold outline-none transition focus:ring-2 focus:ring-amber-600 cursor-pointer shadow-xs"
              >
                <option value="" className="text-[#8C5217]/60 font-semibold">-- Select a Subject --</option>
                {allSubjects.map((subject) => (
                  <option key={subject.id} value={subject.id} className="text-[#241C14] font-extrabold">
                    {subject.spaceName} &rarr; {subject.name}
                  </option>
                ))}
              </select>
            </div>

            {/* CHAPTER DROPDOWN */}
            {selectedSubject && selectedSubject.chapters && selectedSubject.chapters.length > 0 && (
              <div className="animate-in slide-in-from-top-2">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#8C5217] mb-2">
                  Select Chapter (Optional)
                </label>
                <select 
                  value={selectedChapterId}
                  onChange={(e) => setSelectedChapterId(e.target.value)}
                  title="Select a chapter (optional) to organize your note"
                  className="w-full rounded-xl border border-amber-900/15 bg-[#FFFDF9] px-4 py-3 text-sm text-[#241C14] font-extrabold outline-none transition focus:ring-2 focus:ring-amber-600 cursor-pointer shadow-xs"
                >
                  <option value="" className="text-[#8C5217]/60 font-semibold">-- Main Subject Folder --</option>
                  {selectedSubject.chapters.map((chapter) => (
                    <option key={chapter.id} value={chapter.id} className="text-[#241C14] font-extrabold">
                      {chapter.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {/* Modal Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <button 
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-bold text-[#574C40] hover:bg-[#F5EAD9] rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button 
            type="button"
            onClick={handleOrganize}
            disabled={isMoving || !selectedSubjectId || allSubjects.length === 0}
            className="px-5 py-2.5 text-sm text-white font-bold bg-gradient-to-r from-[#9E6524] to-[#754415] hover:from-[#8B561D] hover:to-[#64380E] rounded-xl shadow-md shadow-amber-900/15 transition-all disabled:opacity-50"
          >
            {isMoving ? "Moving..." : "Move Note"}
          </button>
        </div>
      </div>
    </div>
  );
}
