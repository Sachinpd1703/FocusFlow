"use client"

import Link from "next/link"
import { format, formatDistanceToNow, isPast, isToday } from "date-fns"
import Card from "./_components/ui/Card"
import Button from "./_components/ui/Button"
import { useAllNotes } from "@/features/notes/queries/notesQueries"
import { useCreateNote } from "@/features/notes/mutations/createNote"
import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries"
import { useGlobalTasks } from "@/features/tasks/api"

function DashboardStat({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint: string
}) {
  return (
    <Card className="rounded-2xl p-5 sm:p-6">
      <p className="text-sm text-neutral-500">{label}</p>
      <h3 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900">{value}</h3>
      <p className="mt-2 text-sm text-neutral-500">{hint}</p>
    </Card>
  )
}

function LoadingBlock() {
  return <div className="h-32 animate-pulse rounded-2xl bg-neutral-100" />
}

export default function DashboardPage() {
  const { data: notes = [], isLoading: isNotesLoading } = useAllNotes()
  const { data: tasks = [], isLoading: isTasksLoading } = useGlobalTasks("ALL_ACTIVE", true)
  const { data: workspace = [], isLoading: isWorkspaceLoading } = useWorkspace()
  const { mutate: createNote, isPending: isCreatingNote } = useCreateNote()

  const isLoading = isNotesLoading || isTasksLoading || isWorkspaceLoading

  const completedTasks = tasks.filter((task) => task.status === "DONE")
  const openTasks = tasks.filter((task) => task.status !== "DONE")
  const dueTodayTasks = openTasks.filter((task) => task.dueDate && isToday(new Date(task.dueDate)))
  const overdueTasks = openTasks.filter((task) => task.dueDate && isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate)))
  const inFocusTasks = openTasks.filter((task) => task.status === "IN_PROGRESS")
  const recentNotes = [...notes]
    .sort((left, right) => new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime())
    .slice(0, 4)
  const upcomingTasks = [...openTasks]
    .filter((task) => task.dueDate)
    .sort((left, right) => new Date(left.dueDate!).getTime() - new Date(right.dueDate!).getTime())
    .slice(0, 4)

  return (
    <div className="space-y-5 sm:space-y-6 lg:space-y-8">
      <section className="rounded-[1.75rem] border border-neutral-200 bg-white p-5 shadow-sm sm:p-6 lg:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">Overview</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Keep the whole workspace in view.
            </h1>
            <p className="mt-3 text-sm leading-6 text-neutral-500 sm:text-base">
              This dashboard now reflects your actual notes, tasks, and spaces so you can decide what needs action instead of reading sample content.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => createNote("")} disabled={isCreatingNote} className="w-full sm:w-auto">
              {isCreatingNote ? "Creating..." : "Create Note"}
            </Button>
            <Link
              href="/dashboard/tasks"
              className="inline-flex w-full items-center justify-center rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-neutral-200 sm:w-auto"
            >
              Open Tasks
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {isLoading ? (
          <>
            <LoadingBlock />
            <LoadingBlock />
            <LoadingBlock />
            <LoadingBlock />
          </>
        ) : (
          <>
            <DashboardStat
              label="Total Notes"
              value={String(notes.length)}
              hint={`${recentNotes.length} touched recently`}
            />
            <DashboardStat
              label="Tasks Completed"
              value={String(completedTasks.length)}
              hint={`${openTasks.length} still open`}
            />
            <DashboardStat
              label="Due Today"
              value={String(dueTodayTasks.length)}
              hint={overdueTasks.length > 0 ? `${overdueTasks.length} overdue` : "No overdue tasks"}
            />
            <DashboardStat
              label="Active Spaces"
              value={String(workspace.length)}
              hint={`${inFocusTasks.length} tasks currently in focus`}
            />
          </>
        )}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.25fr_0.95fr]">
        <Card className="rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-neutral-900">Recent Notes</h2>
              <p className="mt-1 text-sm text-neutral-500">The notes you have touched most recently.</p>
            </div>
            <Link href="/dashboard/notes" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
              View all notes
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {isLoading ? (
              <>
                <LoadingBlock />
                <LoadingBlock />
              </>
            ) : recentNotes.length > 0 ? (
              recentNotes.map((note) => (
                <Link
                  key={note.id}
                  href={`/dashboard/notes/${note.id}`}
                  className="block rounded-xl border border-neutral-200 bg-neutral-50 p-4 transition hover:border-neutral-300 hover:bg-white"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-neutral-900">
                        {note.title?.trim() || "Untitled note"}
                      </p>
                      <p className="mt-1 text-sm text-neutral-500">
                        Updated {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                      </p>
                    </div>
                    <span className="inline-flex w-fit rounded-full bg-white px-2.5 py-1 text-xs font-medium text-neutral-500">
                      {note.status}
                    </span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-neutral-200 bg-neutral-50 p-6 text-sm text-neutral-500">
                No notes yet. Create your first note to start building the dashboard history.
              </div>
            )}
          </div>
        </Card>

        <Card className="rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-neutral-900">Upcoming Tasks</h2>
              <p className="mt-1 text-sm text-neutral-500">What is coming next across your spaces.</p>
            </div>
            <Link href="/dashboard/tasks/global?filter=today" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
              Open planner
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {isLoading ? (
              <>
                <LoadingBlock />
                <LoadingBlock />
              </>
            ) : upcomingTasks.length > 0 ? (
              upcomingTasks.map((task) => {
                const dueDate = task.dueDate ? new Date(task.dueDate) : null
                const isLate = dueDate ? isPast(dueDate) && !isToday(dueDate) : false

                return (
                  <Link
                    key={task.id}
                    href={task.spaceId ? `/dashboard/tasks?spaceId=${task.spaceId}` : "/dashboard/tasks"}
                    className="block rounded-xl border border-neutral-200 bg-neutral-50 p-4 transition hover:border-neutral-300 hover:bg-white"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-neutral-900">{task.title}</p>
                        <div className="mt-2 flex flex-wrap gap-2 text-xs text-neutral-500">
                          {task.space ? (
                            <span className="rounded-full bg-white px-2.5 py-1">{task.space.name}</span>
                          ) : null}
                          {task.subject ? (
                            <span className="rounded-full bg-white px-2.5 py-1">{task.subject.name}</span>
                          ) : null}
                        </div>
                      </div>

                      <div className="text-right">
                        <p className={`text-xs font-medium ${isLate ? "text-red-600" : "text-neutral-500"}`}>
                          {dueDate ? format(dueDate, "MMM d, h:mm a") : "No due date"}
                        </p>
                        <p className="mt-2 text-xs font-medium text-neutral-400">{task.priority}</p>
                      </div>
                    </div>
                  </Link>
                )
              })
            ) : (
              <div className="rounded-xl border border-dashed border-neutral-200 bg-neutral-50 p-6 text-sm text-neutral-500">
                No scheduled tasks yet. Add a task in the planner to see it reflected here.
              </div>
            )}
          </div>
        </Card>
      </section>
    </div>
  )
}
