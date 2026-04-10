"use client";

import { type ReactNode, useDeferredValue, useEffect, useMemo, useState } from "react";
import { TaskPriority } from "@prisma/client";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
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
      className="rounded-[2rem] border border-white/70 bg-white/90 p-4 shadow-[0_22px_50px_-30px_rgba(73,48,22,0.45)] backdrop-blur"
    >
      <div className="flex items-start gap-3">
        <div className="mt-1 rounded-2xl bg-[#eff8f5] p-2 text-[#2f6b5f]">
          <Plus className="h-4 w-4" />
        </div>
        <div className="flex-1">
          <div className="flex flex-col gap-3 lg:flex-row">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Add a task and keep the momentum moving"
              className="min-w-0 flex-1 rounded-2xl border border-[#e9dcc8] bg-[#fffcf7] px-4 py-3 text-sm text-[#2f2418] outline-none transition focus:border-[#d7b995] focus:ring-2 focus:ring-[#f6dec1]"
            />

            <button
              type="submit"
              disabled={!title.trim() || !selectedSpaceId || isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2f6b5f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#24564c] disabled:cursor-not-allowed disabled:opacity-60"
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
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? "bg-[#2f2418] text-white"
                        : "border border-[#eadfcd] bg-white text-[#755b3d] hover:border-[#d7b995]"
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
      className={`group rounded-[1.6rem] border bg-white/90 transition ${
        isSelected
          ? "border-[#d6b48d] shadow-[0_18px_35px_-28px_rgba(106,73,38,0.65)]"
          : "border-white/60 shadow-[0_12px_30px_-30px_rgba(47,36,24,0.6)] hover:border-[#e9d5b5]"
      }`}
    >
      <div className="flex items-start gap-3 p-4">
        <button
          type="button"
          onClick={() => onToggleComplete(task)}
          className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
            isDone
              ? "border-[#2f6b5f] bg-[#2f6b5f] text-white"
              : "border-[#cfbda3] text-transparent hover:border-[#2f6b5f] hover:text-[#2f6b5f]"
          }`}
          aria-label={isDone ? "Mark task as open" : "Mark task as complete"}
        >
          <CircleDashed className="h-4 w-4" />
        </button>

        <button type="button" onClick={() => onSelect(task.id)} className="min-w-0 flex-1 text-left">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h4
                className={`text-sm font-semibold ${
                  isDone ? "text-[#9d907f] line-through" : "text-[#2f2418]"
                }`}
              >
                {task.title}
              </h4>
              {task.description ? (
                <p className="mt-1 line-clamp-2 text-sm text-[#82674c]">{task.description}</p>
              ) : null}
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              {isFocused ? (
                <span className="rounded-full bg-[#efeaff] px-2.5 py-1 text-[11px] font-semibold text-[#6b4fd3]">
                  In focus
                </span>
              ) : null}
              {task.priority === "HIGH" ? (
                <span className="rounded-full bg-[#fff1ea] px-2.5 py-1 text-[11px] font-semibold text-[#ca5b31]">
                  P1
                </span>
              ) : task.priority === "LOW" ? (
                <span className="rounded-full bg-[#eef7f3] px-2.5 py-1 text-[11px] font-semibold text-[#2f6b5f]">
                  P3
                </span>
              ) : null}
              {dateLabel ? (
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    isOverdue ? "bg-[#fff0ea] text-[#c0502b]" : "bg-[#fff7ea] text-[#8b6b3f]"
                  }`}
                >
                  {dateLabel}
                </span>
              ) : null}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#8c7151]">
            {mode === "global" && task.space ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#f3ede4] px-2.5 py-1">
                <FolderKanban className="h-3 w-3" />
                {task.space.name}
              </span>
            ) : null}
            {task.subject ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#eff8f5] px-2.5 py-1 text-[#2f6b5f]">
                <Layers3 className="h-3 w-3" />
                {task.subject.name}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f7f1e8] px-2.5 py-1">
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
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,240,215,0.9),_transparent_38%),linear-gradient(180deg,#fffdf8_0%,#fff8ef_55%,#fff6f0_100%)]">
      <div className="border-b border-white/70 px-4 py-5 sm:px-6">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#ecdcc5] bg-white/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#8c7151]">
                <span className="h-3.5 w-3.5" aria-hidden="true" />
                Task studio
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#2f2418]">{title}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#7f6447]">{subtitle}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:w-[30rem] xl:grid-cols-4">
              <SummaryCard icon={<Target className="h-4 w-4" />} label="Open tasks" value={String(stats.open)} />
              <SummaryCard icon={<CalendarDays className="h-4 w-4" />} label="Due today" value={String(stats.dueToday)} />
              <SummaryCard icon={<Flame className="h-4 w-4" />} label="In focus" value={String(stats.focus)} />
              <SummaryCard icon={<Layers3 className="h-4 w-4" />} label="Completed" value={String(stats.completed)} />
            </div>
          </div>

          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => {
                const isActive = filter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFilter(option.id)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#2f2418] text-white shadow-lg shadow-[#2f2418]/10"
                        : "border border-[#eadfcd] bg-white/75 text-[#6f573b] hover:border-[#d7b995]"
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

      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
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
          <aside className="hidden w-[22rem] shrink-0 border-l border-white/70 bg-white/45 p-6 xl:block">
            <div className="rounded-[2rem] border border-white/80 bg-[#fffaf3] p-5 shadow-[0_18px_40px_-32px_rgba(47,36,24,0.7)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8c7151]">Focus guide</p>
              <h3 className="mt-3 text-xl font-semibold text-[#2f2418]">
                Keep the list light and the next step obvious.
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-6 text-[#7f6447]">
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
