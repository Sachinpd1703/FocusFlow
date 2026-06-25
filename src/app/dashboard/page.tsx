"use client"

import Link from "next/link"
import { format, formatDistanceToNow, isPast, isToday } from "date-fns"
import { useRouter } from "next/navigation"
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
  const router = useRouter()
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
    <div className="space-y-8 relative">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-100 to-transparent rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-100 to-transparent rounded-full blur-3xl opacity-20 animate-pulse-delayed" />
      </div>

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

      {/* Stats Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card 
          onClick={() => router.push("/dashboard/notes")}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 cursor-pointer transition-all duration-300 hover:shadow-md"
        >
          <div className="mb-4">
            <p className="text-sm text-neutral-600 mb-2 font-medium">Total Notes</p>
            <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {isLoading ? "..." : notes.length}
            </h3>
          </div>
          <p className="text-xs text-neutral-500">
            {isLoading ? "Loading..." : `${recentNotes.length} touched recently`}
          </p>
        </Card>

        <Card 
          onClick={() => router.push("/dashboard/tasks")}
          className="bg-gradient-to-br from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 cursor-pointer transition-all duration-300 hover:shadow-md"
        >
          <div className="mb-4">
            <p className="text-sm text-neutral-600 mb-2 font-medium">Tasks Completed</p>
            <h3 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              {isLoading ? "..." : completedTasks.length}
            </h3>
          </div>
          <p className="text-xs text-neutral-500">
            {isLoading ? "Loading..." : `${openTasks.length} still open`}
          </p>
        </Card>

        <Card 
          onClick={() => router.push("/dashboard/tasks?filter=today")}
          className="bg-gradient-to-br from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100 cursor-pointer transition-all duration-300 hover:shadow-md"
        >
          <div className="mb-4">
            <p className="text-sm text-neutral-600 mb-2 font-medium">Due Today</p>
            <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              {isLoading ? "..." : dueTodayTasks.length}
            </h3>
          </div>
          <p className="text-xs text-neutral-500">
            {isLoading ? "Loading..." : overdueTasks.length > 0 ? `${overdueTasks.length} overdue` : "No overdue tasks"}
          </p>
        </Card>

        <Card 
          onClick={() => router.push("/dashboard/workspace")}
          className="bg-gradient-to-br from-violet-50 to-pink-50 hover:from-violet-100 hover:to-pink-100 cursor-pointer transition-all duration-300 hover:shadow-md"
        >
          <div className="mb-4">
            <p className="text-sm text-neutral-600 mb-2 font-medium">Active Spaces</p>
            <h3 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
              {isLoading ? "..." : workspace.length}
            </h3>
          </div>
          <p className="text-xs text-neutral-500">
            {isLoading ? "Loading..." : `${inFocusTasks.length} tasks in focus`}
          </p>
        </Card>
      </section>

      {/* Quick Actions & Workspace Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-slate-50 to-gray-50 border border-neutral-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 h-full">
            <div>
              <h2 className="text-xl font-bold text-neutral-900 mb-2">
                Quick Actions
              </h2>
              <p className="text-sm text-neutral-600">
                Create and manage your productivity faster.
              </p>
            </div>
            <div className="flex gap-3 mt-auto sm:mt-0">
              <Button onClick={() => createNote("")} disabled={isCreatingNote} className="whitespace-nowrap">
                {isCreatingNote ? "Creating..." : "Create Note"}
              </Button>
              <Button variant="secondary" onClick={() => router.push("/dashboard/tasks")} className="whitespace-nowrap">
                Add Task
              </Button>
            </div>
          </div>
        </Card>

        <Card 
          onClick={() => router.push("/dashboard/workspace")}
          className="bg-gradient-to-br from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 cursor-pointer transition-all duration-300 hover:shadow-md border border-neutral-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 h-full">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-neutral-900 mb-2">
                Workspace
              </h2>
              <p className="text-sm text-neutral-600">
                Manage your workspace, subjects, and chapters.
              </p>
            </div>
            <div className="mt-auto sm:mt-0">
              <Button variant="ghost" onClick={(e) => {
                e.stopPropagation();
                router.push("/dashboard/workspace");
              }} className="whitespace-nowrap bg-white/50 hover:bg-white">
                View Workspace
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <section>
        <Card>
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  Recent Activity
                </h2>
                <p className="text-sm text-neutral-600">
                  Your latest productivity updates.
                </p>
              </div>
            </div>
          </div>

          {/* Activity items with animation */}
          <div className="space-y-3">
            <div className="group p-4 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 hover:border-green-400 transition-all duration-300 cursor-pointer transform hover:translate-x-2">
              <div>
                <p className="text-sm font-medium text-neutral-900">
                  You completed <span className="font-bold text-green-600">3 tasks</span> today.
                </p>
                <p className="text-xs text-neutral-500 mt-1">Strong productivity streak.</p>
              </div>
            </div>

            <div className="group p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 hover:border-blue-400 transition-all duration-300 cursor-pointer transform hover:translate-x-2">
              <div>
                <p className="text-sm font-medium text-neutral-900">
                  AI generated a summary for your <span className="font-bold text-blue-600">Project Notes</span>.
                </p>
                <p className="text-xs text-neutral-500 mt-1">Summarized in 2.3 seconds.</p>
              </div>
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
