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
  { value: "HIGH", label: "P1" },
  { value: "MEDIUM", label: "P2" },
  { value: "LOW", label: "P3" },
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
      await onDelete({ taskId: task.id, spaceId });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="absolute inset-0 z-30 flex justify-end">
      <button
        type="button"
        aria-label="Close task details"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/20 backdrop-blur-[2px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Task details"
        className="relative flex h-full w-full max-w-[30rem] flex-col border-l border-white/60 bg-[#fffdf8] shadow-2xl shadow-slate-900/10"
      >
        <div className="flex items-start justify-between border-b border-[#eadfcd] px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9f7f56]">
              Task details
            </p>
            <h3 className="mt-1 text-lg font-semibold text-[#2f2418]">Refine the plan</h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#e6dbc9] p-2 text-[#8c7151] transition hover:border-[#d0b38f] hover:text-[#2f2418]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
            <label className="block space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c7151]">
                Title
              </span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Review chapter 6 problems"
                className="w-full rounded-2xl border border-[#e6dbc9] bg-white px-4 py-3 text-sm text-[#2f2418] outline-none transition focus:border-[#d0b38f] focus:ring-2 focus:ring-[#f5d9b7]"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c7151]">
                Notes
              </span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={5}
                placeholder="Add context, links, or the exact outcome you want."
                className="w-full rounded-2xl border border-[#e6dbc9] bg-white px-4 py-3 text-sm text-[#2f2418] outline-none transition focus:border-[#d0b38f] focus:ring-2 focus:ring-[#f5d9b7]"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c7151]">
                  State
                </span>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value as TaskStatus)}
                  className="w-full rounded-2xl border border-[#e6dbc9] bg-white px-4 py-3 text-sm text-[#2f2418] outline-none transition focus:border-[#d0b38f] focus:ring-2 focus:ring-[#f5d9b7]"
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c7151]">
                  Priority
                </span>
                <select
                  value={priority}
                  onChange={(event) => setPriority(event.target.value as TaskPriority)}
                  className="w-full rounded-2xl border border-[#e6dbc9] bg-white px-4 py-3 text-sm text-[#2f2418] outline-none transition focus:border-[#d0b38f] focus:ring-2 focus:ring-[#f5d9b7]"
                >
                  {priorityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c7151]">
                Schedule
              </span>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c7151]" />
                <input
                  type="datetime-local"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  className="w-full rounded-2xl border border-[#e6dbc9] bg-white py-3 pl-11 pr-4 text-sm text-[#2f2418] outline-none transition focus:border-[#d0b38f] focus:ring-2 focus:ring-[#f5d9b7]"
                />
              </div>
            </label>

            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c7151]">
                Project context
              </span>
              <div className="rounded-2xl border border-[#e6dbc9] bg-[#fff7ed] p-4 text-sm text-[#5d4630]">
                <div className="flex items-center gap-2 font-medium text-[#2f2418]">
                  <FolderKanban className="h-4 w-4 text-[#9f7f56]" />
                  <span>{currentSpace?.name ?? task.space?.name ?? "Current space"}</span>
                </div>
                <p className="mt-1 text-xs text-[#8c7151]">
                  Keep the task scoped to the right study or work area.
                </p>

                {currentSpace?.subjects && currentSpace.subjects.length > 0 ? (
                  <label className="mt-4 block space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c7151]">
                      Subject / project
                    </span>
                    <select
                      value={subjectId}
                      onChange={(event) => setSubjectId(event.target.value)}
                      className="w-full rounded-2xl border border-[#e6dbc9] bg-white px-4 py-3 text-sm text-[#2f2418] outline-none transition focus:border-[#d0b38f] focus:ring-2 focus:ring-[#f5d9b7]"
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

          <div className="border-t border-[#eadfcd] bg-white/80 px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleDelete}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full border border-[#e6cbc0] px-4 py-2 text-sm font-medium text-[#9f4b38] transition hover:border-[#d8ad9f] hover:bg-[#fff2ee] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#2f6b5f] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#2f6b5f]/20 transition hover:bg-[#24564c] disabled:cursor-not-allowed disabled:opacity-60"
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
