// src/features/notes/components/OrganizeModal.tsx
"use client";

import { useState } from "react";
import { useMoveNote } from "../mutations/moveNote";
import { useWorkspace } from "../workspace/queries/workspaceQueries";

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

  const handleOrganize = () => {
    // API expect karti hai chapterId (aur optional spaceId/subjectId)
    if (!selectedSubjectId) {
      alert("Please select a subject first.");
      return;
    }

    moveNote(
      { 
        subjectId: selectedSubjectId,
        chapterId: selectedChapterId || undefined 
      },
      {
        onSuccess: () => {
          alert("Note moved successfully! ✅");
          onClose();
        },
        onError: (err) => {
          alert("Error: " + err.message);
        }
      }
    );
  };

  // Find selected subject to show its chapters in the second dropdown
  const selectedSubject = workspace
    ?.flatMap((space) => space.subjects)
    ?.find((sub) => sub.id === selectedSubjectId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 transform transition-all">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Organize Note</h3>
        <p className="text-sm text-gray-500 mb-6">Move this draft to a specific Subject or Chapter.</p>

        {isLoadingWorkspace ? (
          <div className="text-sm text-gray-500 mb-6 animate-pulse">Loading workspace...</div>
        ) : (
          <div className="space-y-4 mb-6">
            {/* SUBJECT DROPDOWN */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Subject</label>
              <select 
                value={selectedSubjectId}
                onChange={(e) => {
                  setSelectedSubjectId(e.target.value);
                  setSelectedChapterId(""); // Reset chapter on subject change
                }}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-800"
              >
                <option value="">-- Choose Subject --</option>
                {workspace?.map((space) => (
                  <optgroup key={space.id} label={`📁 ${space.name} Space`}>
                    {space.subjects.map((subject) => (
                      <option key={subject.id} value={subject.id}>
                        {subject.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* CHAPTER DROPDOWN (Only visible if Subject has chapters) */}
            {selectedSubject && selectedSubject.chapters.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Chapter (Optional)</label>
                <select 
                  value={selectedChapterId}
                  onChange={(e) => setSelectedChapterId(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-800"
                >
                  <option value="">-- Main Subject Folder --</option>
                  {selectedSubject.chapters.map((chapter) => (
                    <option key={chapter.id} value={chapter.id}>
                      {chapter.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleOrganize}
            disabled={isMoving || !selectedSubjectId}
            className={`px-4 py-2 text-white font-medium rounded-lg transition-colors ${
              (isMoving || !selectedSubjectId) ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isMoving ? "Moving..." : "Move Note"}
          </button>
        </div>
      </div>
    </div>
  );
}