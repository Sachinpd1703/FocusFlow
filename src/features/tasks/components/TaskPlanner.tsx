"use client";

import { type ReactNode, useDeferredValue, useEffect, useMemo, useState } from "react";
import { TaskPriority } from "@prisma/client";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Check,
  CircleDashed,
  Clock3,
  Filter,
  Flame,
  FolderKanban,
  Layers3,
  Plus,
  Search,
  Target,
} from "lucide-react";
import { addDays, format, isPast, isToday, isTomorrow } from "date-fns";
import { Space as WorkspaceSpace } from "@/features/notes/workspace/queries/workspaceQueries";
import { CreateTaskInput, UpdateTaskInput } from "@/lib/validations/task.schema";
import { TaskWithContext } from "@/features/tasks/types";
import { TaskDetailsPanel } from "./TaskDetailsPanel";

type PlannerFilter = "ALL" | "TODAY" | "UPCOMING" | "FOCUS" | "DONE";

interface TaskPlannerProps {
  title: string;
  subtitle: string;
  tasks?: TaskWithContext[];
  isLoading: boolean;
  error?: Error | null;
  workspace?: WorkspaceSpace[];
  activeSpaceId?: string;
  activeSubjectId?: string;
  mode: "space" | "global";
  initialFilter?: PlannerFilter;
  onCreate?: (data: CreateTaskInput) => Promise<unknown>;
  onUpdate: (input: { taskId: string; spaceId: string; data: UpdateTaskInput }) => Promise<unknown>;
  onDelete: (input: { taskId: string; spaceId: string }) => Promise<unknown>;
}

interface TaskSectionData {
  id: string;
  title: string;
  description: string;
  tone: "focus" | "danger" | "today" | "calm" | "neutral" | "done";
  tasks: TaskWithContext[];
}

interface TaskComposerProps {
  workspace?: WorkspaceSpace[];
  activeSpaceId?: string;
  activeSubjectId?: string;
  mode: "space" | "global";
  onCreate?: (data: CreateTaskInput) => Promise<unknown>;
}

interface TaskRowProps {
  task: TaskWithContext;
  isSelected: boolean;
  mode: "space" | "global";
  onSelect: (taskId: string) => void;
  onToggleComplete: (task: TaskWithContext) => void;
}

const filterOptions: Array<{ id: PlannerFilter; label: string }> = [
  { id: "ALL", label: "Everything" },
  { id: "TODAY", label: "Today" },
  { id: "UPCOMING", label: "Upcoming" },
  { id: "FOCUS", label: "In focus" },
  { id: "DONE", label: "Completed" },
];

const toneClasses: Record<TaskSectionData["tone"], string> = {
  focus: "border-[#d9d0ff] bg-[#f5f0ff]",
  danger: "border-[#f4d0c6] bg-[#fff4ef]",
  today: "border-[#f3ddb4] bg-[#fff8ea]",
  calm: "border-[#d8ece4] bg-[#f4fbf8]",
  neutral: "border-[#e8dccb] bg-[#fffdf8]",
  done: "border-[#dbe7df] bg-[#f6faf7]",
};

function priorityWeight(priority: TaskPriority) {
  switch (priority) {
    case "HIGH":
      return 3;
    case "MEDIUM":
      return 2;
    default:
      return 1;
  }
}

function getTaskDate(task: TaskWithContext) {
  if (!task.dueDate) return null;
  const value = new Date(task.dueDate);
  return Number.isNaN(value.getTime()) ? null : value;
}

function isUpcoming(date: Date | null) {
  if (!date) return false;
  return date > new Date() && date <= addDays(new Date(), 7);
}

function matchesFilter(task: TaskWithContext, filter: PlannerFilter) {
  const date = getTaskDate(task);
  const isDone = task.status === "DONE";
  const overdue = date && isPast(date) && !isToday(date);

  switch (filter) {
    case "TODAY":
      return Boolean(date && (isToday(date) || overdue));
    case "UPCOMING":
      return Boolean(date && !isToday(date) && !overdue && isUpcoming(date));
    case "FOCUS":
      return task.status === "IN_PROGRESS";
    case "DONE":
      return isDone;
    default:
      return true;
  }
}

function sortTasks(tasks: TaskWithContext[]) {
  return [...tasks].sort((left, right) => {
    if (left.status === "IN_PROGRESS" && right.status !== "IN_PROGRESS") return -1;
    if (right.status === "IN_PROGRESS" && left.status !== "IN_PROGRESS") return 1;
    if (left.status === "DONE" && right.status !== "DONE") return 1;
    if (right.status === "DONE" && left.status !== "DONE") return -1;

    const leftDate = getTaskDate(left);
    const rightDate = getTaskDate(right);

    if (leftDate && rightDate) {
      return leftDate.getTime() - rightDate.getTime();
    }

    if (leftDate) return -1;
    if (rightDate) return 1;

    const priorityDiff = priorityWeight(right.priority) - priorityWeight(left.priority);
    if (priorityDiff !== 0) return priorityDiff;

    return left.position - right.position;
  });
}

function buildSections(tasks: TaskWithContext[], filter: PlannerFilter): TaskSectionData[] {
  const sorted = sortTasks(tasks);
  const done = sorted.filter((task) => task.status === "DONE");
  const open = sorted.filter((task) => task.status !== "DONE");
  const focus = open.filter((task) => task.status === "IN_PROGRESS");
  const deferredOpen = open.filter((task) => task.status !== "IN_PROGRESS");
  const overdue = deferredOpen.filter((task) => {
    const date = getTaskDate(task);
    return Boolean(date && isPast(date) && !isToday(date));
  });
  const today = deferredOpen.filter((task) => {
    const date = getTaskDate(task);
    return Boolean(date && isToday(date));
  });
  const upcoming = deferredOpen.filter((task) => {
    const date = getTaskDate(task);
    return Boolean(date && !isToday(date) && !isPast(date) && isUpcoming(date));
  });
  const later = deferredOpen.filter((task) => {
    const date = getTaskDate(task);
    return !date || (!isToday(date) && !isPast(date) && !isUpcoming(date));
  });

  if (filter === "DONE") {
    return [
      {
        id: "done",
        title: "Completed",
        description: "Recently finished work stays here until you need the history.",
        tone: "done",
        tasks: done,
      },
    ];
  }

  if (filter === "FOCUS") {
    return [
      {
        id: "focus",
        title: "In focus",
        description: "A short list of the work that deserves your attention right now.",
        tone: "focus",
        tasks: focus,
      },
    ];
  }

  if (filter === "TODAY") {
    return [
      {
        id: "overdue",
        title: "Overdue",
        description: "Reschedule these or finish them first so the day starts clean.",
        tone: "danger",
        tasks: overdue,
      },
      {
        id: "today",
        title: "Due today",
        description: "The work that defines today.",
        tone: "today",
        tasks: today,
      },
    ];
  }

  if (filter === "UPCOMING") {
    return [
      {
        id: "upcoming",
        title: "Upcoming",
        description: "The next seven days, ready for planning instead of panic.",
        tone: "calm",
        tasks: upcoming,
      },
    ];
  }

  return [
    {
      id: "focus",
      title: "In focus",
      description: "Tasks already in motion so you can keep momentum without context switching.",
      tone: "focus",
      tasks: focus,
    },
    {
      id: "overdue",
      title: "Overdue",
      description: "Clean these up first or explicitly move them forward.",
      tone: "danger",
      tasks: overdue,
    },
    {
      id: "today",
      title: "Today",
      description: "The list that should feel doable, not punishing.",
      tone: "today",
      tasks: today,
    },
    {
      id: "upcoming",
      title: "Upcoming",
      description: "Near-term work that is coming into focus next.",
      tone: "calm",
      tasks: upcoming,
    },
    {
      id: "later",
      title: "Later",
      description: "Everything unscheduled or intentionally parked for a calmer moment.",
      tone: "neutral",
      tasks: later,
    },
    {
      id: "done",
      title: "Completed",
      description: "A lightweight archive so progress stays visible.",
      tone: "done",
      tasks: done,
    },
  ];
}

function formatTaskDate(task: TaskWithContext) {
  const date = getTaskDate(task);
  if (!date) return null;

  if (isToday(date)) return "Today";
  if (isTomorrow(date)) return "Tomorrow";
  if (isPast(date)) return `Overdue - ${format(date, "MMM d")}`;
  return format(date, "EEE, MMM d");
}

function TaskComposer({
  workspace,
  activeSpaceId,
  activeSubjectId,
  mode,
  onCreate,
}: TaskComposerProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
  const [duePreset, setDuePreset] = useState<"NONE" | "TODAY" | "TOMORROW">("NONE");
  const [selectedSpaceId, setSelectedSpaceId] = useState(activeSpaceId ?? workspace?.[0]?.id ?? "");
  const [selectedSubjectId, setSelectedSubjectId] = useState(activeSubjectId ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedSpace = useMemo(
    () => workspace?.find((space) => space.id === selectedSpaceId) ?? null,
    [workspace, selectedSpaceId]
  );

  useEffect(() => {
    if (activeSpaceId) setSelectedSpaceId(activeSpaceId);
  }, [activeSpaceId]);

  useEffect(() => {
    if (activeSubjectId) setSelectedSubjectId(activeSubjectId);
  }, [activeSubjectId]);

  useEffect(() => {
    if (selectedSubjectId && selectedSpace && !selectedSpace.subjects.some((subject) => subject.id === selectedSubjectId)) {
      setSelectedSubjectId("");
    }
  }, [selectedSpace, selectedSubjectId]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextTitle = title.trim();

    if (!nextTitle || !selectedSpaceId || !onCreate) {
      return;
    }

    let dueDate: string | null = null;

    if (duePreset === "TODAY") {
      dueDate = new Date().toISOString();
    } else if (duePreset === "TOMORROW") {
      dueDate = addDays(new Date(), 1).toISOString();
    }

    setIsSubmitting(true);

    try {
      await onCreate({
        title: nextTitle,
        priority,
        spaceId: selectedSpaceId,
        subjectId: selectedSubjectId || null,
        dueDate,
        status: "TODO",
      });
      setTitle("");
      setPriority("MEDIUM");
      setDuePreset("NONE");
      if (!activeSubjectId) {
        setSelectedSubjectId("");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/95 p-5 shadow-[0_16px_40px_rgba(120,80,30,0.06)] backdrop-blur-md"
    >
      <div className="flex items-start gap-3">
        <div className="mt-1 rounded-xl bg-[#F5EAD9] p-2 text-[#8C5217]">
          <Plus className="h-4 w-4" />
        </div>
        <div className="flex-1">
          <div className="flex flex-col gap-3 lg:flex-row">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Add a task and keep the momentum moving"
              className="min-w-0 flex-1 rounded-xl border border-amber-900/15 bg-[#FFFDF9] px-4 py-3 text-sm text-[#241C14] placeholder-[#8C5217]/50 font-medium outline-none transition focus:ring-2 focus:ring-amber-600 focus:border-[#8C5217]"
            />

            <button
              type="submit"
              disabled={!title.trim() || !selectedSpaceId || isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#9E6524] to-[#754415] px-5 py-3 text-sm font-bold text-white shadow-md shadow-amber-900/15 transition hover:from-[#8B561D] hover:to-[#64380E] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Capture task
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "NONE", label: "No date" },
                { id: "TODAY", label: "Today" },
                { id: "TOMORROW", label: "Tomorrow" },
              ].map((preset) => {
                const isActive = duePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setDuePreset(preset.id as "NONE" | "TODAY" | "TOMORROW")}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      isActive
                        ? "bg-[#241C14] text-white shadow-xs"
                        : "border border-amber-900/10 bg-[#FFFDF9] text-[#574C40] hover:bg-[#F5EAD9]/60 hover:text-[#241C14]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-2 sm:grid-cols-3 xl:w-auto">
              {mode === "global" ? (
                <select
                  value={selectedSpaceId}
                  onChange={(event) => setSelectedSpaceId(event.target.value)}
                  className="rounded-full border border-[#eadfcd] bg-white px-3 py-2 text-sm text-[#5d4630] outline-none transition focus:border-[#d7b995]"
                >
                  {workspace?.map((space) => (
                    <option key={space.id} value={space.id}>
                      {space.name}
                    </option>
                  ))}
                </select>
              ) : null}

              {selectedSpace?.subjects && selectedSpace.subjects.length > 0 && !activeSubjectId ? (
                <select
                  value={selectedSubjectId}
                  onChange={(event) => setSelectedSubjectId(event.target.value)}
                  className="rounded-full border border-[#eadfcd] bg-white px-3 py-2 text-sm text-[#5d4630] outline-none transition focus:border-[#d7b995]"
                >
                  <option value="">No subject</option>
                  {selectedSpace.subjects.map((subject) => (
                    <option key={subject.id} value={subject.id}>
                      {subject.name}
                    </option>
                  ))}
                </select>
              ) : null}

              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value as TaskPriority)}
                className="rounded-full border border-[#eadfcd] bg-white px-3 py-2 text-sm text-[#5d4630] outline-none transition focus:border-[#d7b995]"
              >
                <option value="HIGH">Priority P1</option>
                <option value="MEDIUM">Priority P2</option>
                <option value="LOW">Priority P3</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

function TaskRow({ task, isSelected, mode, onSelect, onToggleComplete }: TaskRowProps) {
  const dateLabel = formatTaskDate(task);
  const isDone = task.status === "DONE";
  const isFocused = task.status === "IN_PROGRESS";
  const isOverdue = Boolean(task.dueDate && !isDone && formatTaskDate(task)?.startsWith("Overdue"));

  return (
    <div
      className={`group rounded-2xl sm:rounded-3xl border bg-[#FFFDF9] transition p-3.5 sm:p-4 ${
        isSelected
          ? "border-amber-900/30 shadow-md"
          : "border-amber-900/10 shadow-xs hover:border-amber-900/25"
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete(task);
          }}
          className={`group/btn mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
            isDone
              ? "border-[#241C14] bg-[#241C14] text-white shadow-xs scale-105"
              : "border-amber-900/30 bg-[#FFFDF9] text-[#8C5217] hover:border-[#241C14] hover:bg-[#241C14] hover:text-white"
          }`}
          aria-label={isDone ? "Mark task as open" : "Mark task as complete"}
        >
          {isDone ? (
            <Check className="h-3.5 w-3.5 stroke-[3]" />
          ) : (
            <Check className="h-3.5 w-3.5 stroke-[2.5] opacity-0 group-hover/btn:opacity-100 transition-opacity" />
          )}
        </button>

        <button type="button" onClick={() => onSelect(task.id)} className="min-w-0 flex-1 text-left">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3">
            <div className="min-w-0">
              <h4
                className={`text-sm font-extrabold ${
                  isDone ? "text-[#8C5217]/50 line-through" : "text-[#241C14]"
                }`}
              >
                {task.title}
              </h4>
              {task.description ? (
                <p className="mt-1 line-clamp-2 text-xs sm:text-sm font-medium text-[#574C40]">{task.description}</p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-start sm:justify-end gap-1.5 sm:gap-2 mt-1 sm:mt-0">
              {isFocused ? (
                <span className="rounded-full bg-[#F5EAD9] border border-amber-900/10 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold text-[#8C5217]">
                  In focus
                </span>
              ) : null}
              {task.priority === "HIGH" ? (
                <span className="rounded-full bg-[#FDF4EE] border border-amber-900/10 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold text-[#B85B28]">
                  P1
                </span>
              ) : task.priority === "LOW" ? (
                <span className="rounded-full bg-[#E1EFE1] border border-emerald-900/10 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold text-[#2D6A4F]">
                  P3
                </span>
              ) : null}
              {dateLabel ? (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold border ${
                    isOverdue ? "bg-[#FDF4EE] text-[#B85B28] border-amber-900/10" : "bg-[#F5EAD9] text-[#8C5217] border-amber-900/10"
                  }`}
                >
                  {dateLabel}
                </span>
              ) : null}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] font-semibold text-[#8C5217]/80">
            {mode === "global" && task.space ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EAD9]/60 border border-amber-900/10 px-2.5 py-0.5">
                <FolderKanban className="h-3 w-3" />
                {task.space.name}
              </span>
            ) : null}
            {task.subject ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E1EFE1]/80 border border-emerald-900/10 px-2.5 py-0.5 text-[#2D6A4F]">
                <Layers3 className="h-3 w-3" />
                {task.subject.name}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EAD9]/40 border border-amber-900/10 px-2.5 py-0.5">
              <Clock3 className="h-3 w-3" />
              {isDone ? "Completed" : isFocused ? "Currently active" : "Open"}
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}

function TaskSection({
  section,
  selectedTaskId,
  mode,
  onSelect,
  onToggleComplete,
}: {
  section: TaskSectionData;
  selectedTaskId?: string;
  mode: "space" | "global";
  onSelect: (taskId: string) => void;
  onToggleComplete: (task: TaskWithContext) => void;
}) {
  if (section.tasks.length === 0) {
    return null;
  }

  return (
    <section className={`rounded-[2rem] border p-4 sm:p-5 ${toneClasses[section.tone]}`}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-[#2f2418]">{section.title}</h3>
          <p className="mt-1 max-w-2xl text-sm text-[#7f6447]">{section.description}</p>
        </div>
        <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#7f6447]">
          {section.tasks.length}
        </span>
      </div>

      <div className="space-y-3">
        {section.tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            isSelected={selectedTaskId === task.id}
            mode={mode}
            onSelect={onSelect}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </div>
    </section>
  );
}

function SummaryCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-white/70 bg-white/85 p-4 shadow-[0_18px_40px_-34px_rgba(47,36,24,0.75)]">
      <div className="flex items-center gap-2 text-[#9f7f56]">{icon}</div>
      <div className="mt-3 text-2xl font-semibold text-[#2f2418]">{value}</div>
      <p className="mt-1 text-sm text-[#7f6447]">{label}</p>
    </div>
  );
}

export function TaskPlanner({
  title,
  subtitle,
  tasks,
  isLoading,
  error,
  workspace,
  activeSpaceId,
  activeSubjectId,
  mode,
  initialFilter = "ALL",
  onCreate,
  onUpdate,
  onDelete,
}: TaskPlannerProps) {
  const [filter, setFilter] = useState<PlannerFilter>(initialFilter);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const normalizedQuery = deferredSearchQuery.trim().toLowerCase();
  const allTasks = useMemo(() => tasks ?? [], [tasks]);

  const visibleTasks = useMemo(() => {
    return allTasks.filter((task) => {
      const matchesSearch =
        !normalizedQuery ||
        task.title.toLowerCase().includes(normalizedQuery) ||
        task.description?.toLowerCase().includes(normalizedQuery) ||
        task.subject?.name.toLowerCase().includes(normalizedQuery) ||
        task.space?.name.toLowerCase().includes(normalizedQuery);

      return matchesSearch && matchesFilter(task, filter);
    });
  }, [allTasks, filter, normalizedQuery]);

  const sections = useMemo(() => buildSections(visibleTasks, filter), [visibleTasks, filter]);

  const selectedTask = useMemo(
    () => allTasks.find((task) => task.id === selectedTaskId) ?? null,
    [allTasks, selectedTaskId]
  );

  const stats = useMemo(() => {
    const open = allTasks.filter((task) => task.status !== "DONE").length;
    const dueToday = allTasks.filter((task) => {
      const date = getTaskDate(task);
      return Boolean(date && isToday(date) && task.status !== "DONE");
    }).length;
    const focus = allTasks.filter((task) => task.status === "IN_PROGRESS").length;
    const completed = allTasks.filter((task) => task.status === "DONE").length;

    return { open, dueToday, focus, completed };
  }, [allTasks]);

  const handleToggleComplete = async (task: TaskWithContext) => {
    const spaceId = task.space?.id ?? task.spaceId ?? activeSpaceId;
    if (!spaceId) return;

    await onUpdate({
      taskId: task.id,
      spaceId,
      data: {
        status: task.status === "DONE" ? "TODO" : "DONE",
      },
    });
  };

  if (isLoading) {
    return (
      <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((key) => (
          <div key={key} className="h-32 animate-pulse rounded-[1.8rem] bg-[#f2e7d5]" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-6 rounded-[1.8rem] border border-[#f0c7bb] bg-[#fff1eb] p-6 text-[#8c3d2d]">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <AlertCircle className="h-5 w-5" />
          We could not load the task space.
        </div>
        <p className="mt-2 text-sm text-[#9f5a49]">
          Refresh once more. If it keeps happening, the API layer needs a quick check.
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full min-w-0 flex-1 flex-col overflow-y-auto lg:overflow-hidden bg-[#FAF6F0]">
      <div className="border-b border-amber-900/10 p-3 sm:p-6">
        <div className="flex flex-col gap-4 sm:gap-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-900/10 bg-[#F5EAD9]/80 px-3 py-0.5 sm:px-3.5 sm:py-1 text-xs font-extrabold uppercase tracking-wider text-[#8C5217] shadow-xs">
                <Target className="h-3.5 w-3.5 text-[#C07E2B]" />
                Task studio
              </div>
              <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#241C14]">{title}</h2>
              <p className="mt-1 max-w-3xl text-xs sm:text-sm font-semibold leading-relaxed text-[#574C40]">{subtitle}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 xl:w-[30rem]">
              <SummaryCard icon={<Target className="h-4 w-4" />} label="Open tasks" value={String(stats.open)} />
              <SummaryCard icon={<CalendarDays className="h-4 w-4" />} label="Due today" value={String(stats.dueToday)} />
              <SummaryCard icon={<Flame className="h-4 w-4" />} label="In focus" value={String(stats.focus)} />
              <SummaryCard icon={<Layers3 className="h-4 w-4" />} label="Completed" value={String(stats.completed)} />
            </div>
          </div>

          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 max-w-full no-scrollbar">
              {filterOptions.map((option) => {
                const isActive = filter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFilter(option.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs font-extrabold transition-all ${
                      isActive
                        ? "bg-[#241C14] text-white shadow-md"
                        : "border border-amber-900/10 bg-[#FFFDF9] text-[#574C40] hover:bg-[#F5EAD9] hover:text-[#241C14]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex w-full items-center gap-3 xl:max-w-[24rem]">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c7151]" />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search tasks, notes, or context"
                  className="w-full rounded-full border border-[#eadfcd] bg-white/80 py-3 pl-11 pr-4 text-sm text-[#2f2418] outline-none transition focus:border-[#d7b995] focus:ring-2 focus:ring-[#f6dec1]"
                />
              </div>

              <div className="hidden rounded-full border border-[#eadfcd] bg-white/75 px-3 py-3 text-[#8c7151] sm:inline-flex">
                <Filter className="h-4 w-4" />
              </div>
            </div>
          </div>

          {onCreate ? (
            <TaskComposer
              workspace={workspace}
              activeSpaceId={activeSpaceId}
              activeSubjectId={activeSubjectId}
              mode={mode}
              onCreate={onCreate}
            />
          ) : null}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 overflow-y-auto lg:overflow-visible">
        <div className="min-w-0 flex-1 overflow-y-auto px-4 py-4 sm:py-6 sm:px-6 pb-28 sm:pb-12">
          <div className="space-y-4">
            {sections.some((section) => section.tasks.length > 0) ? (
              sections.map((section) => (
                <TaskSection
                  key={section.id}
                  section={section}
                  selectedTaskId={selectedTaskId ?? undefined}
                  mode={mode}
                  onSelect={setSelectedTaskId}
                  onToggleComplete={handleToggleComplete}
                />
              ))
            ) : (
              <div className="rounded-[2rem] border border-dashed border-[#dcc8aa] bg-white/75 px-6 py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7efe4] text-[#9f7f56]">
                  <span className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#2f2418]">Nothing in this lane yet</h3>
                <p className="mt-2 text-sm text-[#7f6447]">
                  Capture a task above or switch the filter to see another slice of your work.
                </p>
              </div>
            )}
          </div>
        </div>

        {!selectedTask ? (
          <aside className="hidden w-80 shrink-0 border-l border-amber-900/10 bg-[#FFFDF9]/40 p-6 xl:block overflow-y-auto">
            <div className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9] p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">Focus guide</p>
              <h3 className="mt-3 text-xl font-extrabold text-[#241C14]">
                Keep the list light and the next step obvious.
              </h3>
              <div className="mt-5 space-y-4 text-sm font-medium leading-relaxed text-[#574C40]">
                <p>Use Today for commitment, Upcoming for planning, and In focus for the few tasks already in motion.</p>
                <p>Open any task to add notes, refine the schedule, and keep subject context tidy.</p>
                <p>When the list starts feeling heavy, move work out of Today before adding more.</p>
              </div>
            </div>
          </aside>
        ) : null}
      </div>

      <TaskDetailsPanel
        task={selectedTask}
        isOpen={Boolean(selectedTask)}
        workspace={workspace}
        fallbackSpaceId={activeSpaceId}
        onClose={() => setSelectedTaskId(null)}
        onSave={onUpdate}
        onDelete={onDelete}
      />
    </div>
  );
}
