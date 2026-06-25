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
          alert("Note moved successfully.");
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 transform transition-all pointer-events-auto border border-gray-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Organize Note</h3>
        <p className="text-sm text-gray-600 mb-6">Move this draft to a specific Subject or Chapter.</p>

        {isLoadingWorkspace ? (
          <div className="text-sm text-gray-500 mb-6 animate-pulse">Loading workspace...</div>
        ) : (
          <div className="space-y-5 mb-6">
            {/* SUBJECT DROPDOWN */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Select Subject</label>
              <select 
                value={selectedSubjectId}
                onChange={(e) => {
                  setSelectedSubjectId(e.target.value);
                  setSelectedChapterId(""); // Reset chapter on subject change
                }}
                title="Select a subject for your note"
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-gray-800 font-medium bg-white cursor-pointer hover:border-gray-400 transition-colors"
              >
                <option value="" className="text-gray-600">-- Choose Subject --</option>
                {workspace?.map((space) => (
                  <optgroup key={space.id} label={`${space.name} Space`}>
                    {space.subjects.map((subject) => (
                      <option key={subject.id} value={subject.id} className="text-gray-800">
                        {subject.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* CHAPTER DROPDOWN (Only visible if Subject has chapters) */}
            {selectedSubject && selectedSubject.chapters.length > 0 && (
              <div className="animate-in slide-in-from-top-2">
                <label className="block text-sm font-semibold text-gray-800 mb-2">Select Chapter (Optional)</label>
                <select 
                  value={selectedChapterId}
                  onChange={(e) => setSelectedChapterId(e.target.value)}
                  title="Select a chapter (optional) to organize your note"
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-gray-800 font-medium bg-white cursor-pointer hover:border-gray-400 transition-colors"
                >
                  <option value="" className="text-gray-600">-- Main Subject Folder --</option>
                  {selectedSubject.chapters.map((chapter) => (
                    <option key={chapter.id} value={chapter.id} className="text-gray-800">
                      {chapter.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 text-gray-700 font-semibold hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105"
          >
            Cancel
          </button>
          <button 
            onClick={handleOrganize}
            disabled={isMoving || !selectedSubjectId}
            className={`px-6 py-2.5 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 ${
              (isMoving || !selectedSubjectId) ? "bg-gray-400 cursor-not-allowed opacity-50" : "bg-gradient-to-r from-blue-600 to-blue-700 hover:shadow-lg hover:shadow-blue-500/30"
            }`}
          >
            {isMoving ? "Moving..." : "Move Note"}
          </button>
        </div>
      </div>
    </div>
  );
}
