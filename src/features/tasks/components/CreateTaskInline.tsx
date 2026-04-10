"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useCreateTask } from "../api";

interface CreateTaskInlineProps {
  spaceId: string;
}

export function CreateTaskInline({ spaceId }: CreateTaskInlineProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  
  const { mutate, isPending } = useCreateTask();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    mutate(
      { title, spaceId, status: "TODO", priority: "MEDIUM" },
      {
        onSuccess: () => {
          setTitle("");
          setIsEditing(false);
        }
      }
    );
  };

  if (!isEditing) {
    return (
      <button
        onClick={() => setIsEditing(true)}
        className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors w-full"
      >
        <Plus className="w-4 h-4" />
        <span className="font-medium">Add Task</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        className="w-full text-sm p-3 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
        onBlur={() => {
          if (!title.trim()) setIsEditing(false);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setIsEditing(false);
        }}
        disabled={isPending}
      />
    </form>
  );
}
