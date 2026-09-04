"use client";

import { useEffect, useMemo, useState } from "react";
import { TaskPriority, TaskStatus } from "@prisma/client";
import { CalendarDays, FolderKanban, Save, Trash2, X } from "lucide-react";
import { Space as WorkspaceSpace } from "@/features/notes/workspace/queries/workspaceQueries";
import { UpdateTaskInput } from "@/lib/validations/task.schema";
import { TaskWithContext } from "@/features/tasks/types";

interface TaskDetailsPanelProps {
  task: TaskWithContext | null;
  isOpen: boolean;
  workspace?: WorkspaceSpace[];
  fallbackSpaceId?: string;
  onClose: () => void;
  onSave: (input: { taskId: string; spaceId: string; data: UpdateTaskInput }) => Promise<unknown>;
  onDelete: (input: { taskId: string; spaceId: string }) => Promise<unknown>;
}

const statusOptions: Array<{ value: TaskStatus; label: string }> = [
  { value: "TODO", label: "Open" },
  { value: "IN_PROGRESS", label: "In focus" },
  { value: "DONE", label: "Completed" },
];

const priorityOptions: Array<{ value: TaskPriority; label: string }> = [
  { value: "HIGH", label: "P1 - High" },
  { value: "MEDIUM", label: "P2 - Medium" },
  { value: "LOW", label: "P3 - Low" },
];

function toDateTimeLocalValue(value?: string | null) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const pad = (part: number) => String(part).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

function toIsoString(value: string) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return date.toISOString();
}

export function TaskDetailsPanel({
  task,
  isOpen,
  workspace,
  fallbackSpaceId,
  onClose,
  onSave,
  onDelete,
}: TaskDetailsPanelProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("TODO");
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
  const [subjectId, setSubjectId] = useState<string>("");
  const [dueDate, setDueDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const spaceId = task?.space?.id ?? task?.spaceId ?? fallbackSpaceId ?? "";

  const currentSpace = useMemo(
    () => workspace?.find((space) => space.id === spaceId) ?? null,
    [workspace, spaceId]
  );

  useEffect(() => {
    if (!task) return;

    setTitle(task.title);
    setDescription(task.description ?? "");
    setStatus(task.status);
    setPriority(task.priority);
    setSubjectId(task.subject?.id ?? "");
    setDueDate(toDateTimeLocalValue(task.dueDate?.toString()));
  }, [task]);

  if (!isOpen || !task) {
    return null;
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextTitle = title.trim();

    if (!nextTitle || !spaceId) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSave({
        taskId: task.id,
        spaceId,
        data: {
          title: nextTitle,
          description: description.trim() ? description.trim() : null,
          status,
          priority,
          subjectId: subjectId || null,
          dueDate: toIsoString(dueDate),
        },
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!spaceId) return;

    setIsSubmitting(true);
    try {
      await onDelete({
        taskId: task.id,
        spaceId,
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Mobile & Desktop Backdrop */}
      <button
        type="button"
        aria-label="Close task details"
        onClick={onClose}
        className="absolute inset-0 bg-[#241C14]/40 backdrop-blur-sm transition-opacity"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Task details"
        className="relative flex h-full w-full max-w-full sm:max-w-[28rem] flex-col border-l border-amber-900/10 bg-[#FFFDF9] shadow-2xl animate-in slide-in-from-right duration-200"
      >
        <div className="flex items-center justify-between border-b border-amber-900/10 px-4 py-3.5 sm:px-5 sm:py-4 bg-[#FFFDF9]/90 backdrop-blur-md">
          <div>
            <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">
              Task details
            </p>
            <h3 className="mt-0.5 text-base sm:text-lg font-extrabold text-[#241C14]">Refine the plan</h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-amber-900/10 bg-[#F5EAD9] p-1.5 sm:p-2 text-[#241C14] hover:bg-[#EADCC9] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-4 sm:space-y-5 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
            <label className="block space-y-1.5 sm:space-y-2">
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">
                Title
              </span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Review chapter notes"
                className="w-full rounded-xl border border-amber-900/15 bg-[#FFFDF9] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-[#241C14] font-medium outline-none transition focus:ring-2 focus:ring-amber-600"
              />
            </label>

            <label className="block space-y-1.5 sm:space-y-2">
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">
                Notes & Context
              </span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={4}
                placeholder="Add context, links, or the exact outcome you want."
                className="w-full rounded-xl border border-amber-900/15 bg-[#FFFDF9] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-[#241C14] font-medium outline-none transition focus:ring-2 focus:ring-amber-600"
              />
            </label>

            <div className="grid gap-3 sm:gap-4 grid-cols-2">
              <label className="block space-y-1.5 sm:space-y-2">
                <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">
                  State
                </span>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value as TaskStatus)}
                  className="w-full rounded-xl border border-amber-900/15 bg-[#FFFDF9] px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-[#241C14] font-bold outline-none transition focus:ring-2 focus:ring-amber-600"
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5 sm:space-y-2">
                <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">
                  Priority
                </span>
                <select
                  value={priority}
                  onChange={(event) => setPriority(event.target.value as TaskPriority)}
                  className="w-full rounded-xl border border-amber-900/15 bg-[#FFFDF9] px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-[#241C14] font-bold outline-none transition focus:ring-2 focus:ring-amber-600"
                >
                  {priorityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-1.5 sm:space-y-2">
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">
                Schedule
              </span>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C5217]" />
                <input
                  type="datetime-local"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  className="w-full rounded-xl border border-amber-900/15 bg-[#FFFDF9] py-2 sm:py-2.5 pl-10 pr-3 text-xs sm:text-sm text-[#241C14] font-semibold outline-none transition focus:ring-2 focus:ring-amber-600"
                />
              </div>
            </label>

            <div className="space-y-2">
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">
                Project context
              </span>
              <div className="rounded-2xl border border-amber-900/10 bg-[#F5EAD9]/40 p-3.5 sm:p-4 text-xs sm:text-sm text-[#241C14]">
                <div className="flex items-center gap-2 font-bold text-[#241C14]">
                  <FolderKanban className="h-4 w-4 text-[#8C5217]" />
                  <span>{currentSpace?.name ?? task.space?.name ?? "Current space"}</span>
                </div>
                <p className="mt-1 text-[11px] sm:text-xs font-semibold text-[#8C5217]/70">
                  Keep the task scoped to the right study or work area.
                </p>

                {currentSpace?.subjects && currentSpace.subjects.length > 0 ? (
                  <label className="mt-3 block space-y-1.5">
                    <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">
                      Subject / project
                    </span>
                    <select
                      value={subjectId}
                      onChange={(event) => setSubjectId(event.target.value)}
                      className="w-full rounded-xl border border-amber-900/15 bg-[#FFFDF9] px-3 py-2 text-xs sm:text-sm text-[#241C14] font-bold outline-none transition focus:ring-2 focus:ring-amber-600"
                    >
                      <option value="">No subject</option>
                      {currentSpace.subjects.map((subject) => (
                        <option key={subject.id} value={subject.id}>
                          {subject.name}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
              </div>
            </div>
          </div>

          <div className="border-t border-amber-900/10 bg-[#FFFDF9] px-4 py-3.5 sm:px-5 sm:py-4">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleDelete}
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-amber-900/10 bg-[#FDF4EE] px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-bold text-[#B85B28] transition hover:bg-[#F7E2D3] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-gradient-to-r from-[#9E6524] to-[#754415] px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-amber-900/15 transition hover:from-[#8B561D] hover:to-[#64380E] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                Save changes
              </button>
            </div>
          </div>
        </form>
      </aside>
    </div>
  );
}
