// src/features/notes/components/OrganizeModal.tsx
"use client";

import { useState } from "react";
import { useMoveNote } from "../mutations/moveNote";

interface OrganizeModalProps {
  noteId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function OrganizeModal({ noteId, isOpen, onClose }: OrganizeModalProps) {
  const { mutate: moveNote, isPending } = useMoveNote(noteId);
  
  // Future me hum ye IDs database se fetch karenge
  // Abhi test karne ke liye hum ek dummy Space ID rakh rahe hain
  const [selectedSpace, setSelectedSpace] = useState<string>("test-space-id-123");

  if (!isOpen) return null;

  const handleOrganize = () => {
    // API ko hit karenge spaceId ke sath
    moveNote(
      { spaceId: selectedSpace },
      {
        onSuccess: () => {
          alert("Note moved successfully!");
          onClose();
        },
        onError: (err) => {
          alert("Error: " + err.message);
        }
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 transform transition-all">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Organize Note</h3>
        <p className="text-sm text-gray-500 mb-6">Move this draft to a specific Space or Chapter.</p>

        {/* Temporary dropdown for UI test */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Destination</label>
          <select 
            value={selectedSpace}
            onChange={(e) => setSelectedSpace(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="test-space-id-123">📚 Academic Workspace</option>
            <option value="test-space-id-456">🚀 Project Workspace</option>
          </select>
          <p className="text-xs text-gray-400 mt-2">
            * Actual folders will be loaded here once we build the Syllabus module.
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleOrganize}
            disabled={isPending}
            className={`px-4 py-2 text-white font-medium rounded-lg transition-colors ${
              isPending ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isPending ? "Moving..." : "Move Note"}
          </button>
        </div>
      </div>
    </div>
  );
}