// src/features/notes/components/DeleteNoteModal.tsx
"use client";

import { useDeleteNote } from "../mutations/deleteNote";
import { useRouter } from "next/navigation";
import { Trash2, X } from "lucide-react";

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
        router.push("/dashboard/notes");
      },
      onError: (err) => {
        alert("Error: " + err.message);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#241C14]/40 backdrop-blur-sm p-4">
      <div className="bg-[#FFFDF9] border border-amber-900/15 rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#FDF4EE] border border-amber-900/10 flex items-center justify-center text-[#B85B28]">
              <Trash2 className="w-4 h-4" />
            </div>
            <h3 className="text-xl font-extrabold text-[#241C14]">Delete Note</h3>
          </div>
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-full bg-[#F5EAD9]/60 hover:bg-[#F5EAD9] text-[#241C14] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm font-semibold text-[#8C5217]/80 mb-6 leading-relaxed">
          Are you sure you want to delete this note? This action cannot be undone, and it will be permanently removed from your drive.
        </p>

        <div className="flex justify-end gap-3">
          <button 
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="px-4 py-2.5 text-sm font-bold text-[#574C40] hover:bg-[#F5EAD9] rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button 
            type="button"
            onClick={handleDelete}
            disabled={isPending}
            className="px-5 py-2.5 text-sm font-bold text-[#B85B28] bg-[#FDF4EE] hover:bg-[#F7E2D3] border border-amber-900/10 rounded-xl transition-all disabled:opacity-50"
          >
            {isPending ? "Deleting..." : "Delete Permanently"}
          </button>
        </div>
      </div>
    </div>
  );
}