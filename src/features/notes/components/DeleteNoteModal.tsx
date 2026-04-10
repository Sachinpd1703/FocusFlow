// src/features/notes/components/DeleteNoteModal.tsx
"use client";

import { useDeleteNote } from "../mutations/deleteNote";
import { useRouter } from "next/navigation";

interface DeleteNoteModalProps {
  noteId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function DeleteNoteModal({ noteId, isOpen, onClose }: DeleteNoteModalProps) {
  const { mutate: deleteNote, isPending } = useDeleteNote();
  const router = useRouter();

  if (!isOpen) return null;

  const handleDelete = () => {
    deleteNote(noteId, {
      onSuccess: () => {
        onClose();
        // Delete hone ke baad user ko wapas notes list par bhej do
        router.push("/dashboard/notes");
      },
      onError: (err) => {
        alert("Error: " + err.message);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <h3 className="text-xl font-bold text-red-600 mb-2">Delete Note</h3>
        <p className="text-sm text-gray-500 mb-6">
          Are you sure you want to delete this note? This action cannot be undone, and it will be permanently removed from your Google Drive.
        </p>

        <div className="flex justify-end gap-3">
          <button 
            onClick={onClose}
            disabled={isPending}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleDelete}
            disabled={isPending}
            className={`px-4 py-2 text-white font-medium rounded-lg transition-colors ${
              isPending ? "bg-red-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {isPending ? "Deleting..." : "Delete Permanently"}
          </button>
        </div>
      </div>
    </div>
  );
}