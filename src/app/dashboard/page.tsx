"use client"

import Link from "next/link"
import { format, formatDistanceToNow, isPast, isToday } from "date-fns"
import { useRouter } from "next/navigation"
import { Sparkles, BookOpen, CheckCircle2, Clock, Layers, ArrowRight, Zap, Plus } from "lucide-react"
import Card from "./_components/ui/Card"
import Button from "./_components/ui/Button"
import { useAllNotes } from "@/features/notes/queries/notesQueries"
import { useCreateNote } from "@/features/notes/mutations/createNote"
import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries"
import { useGlobalTasks } from "@/features/tasks/api"

function LoadingBlock() {
  return <div className="h-32 animate-pulse rounded-3xl bg-[#F5EAD9]/40 border border-amber-900/10" />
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
    <div className="p-3 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 relative max-w-7xl mx-auto">

      {/* Hero Overview Banner */}
      <section className="rounded-3xl sm:rounded-[2.5rem] border border-amber-900/10 bg-gradient-to-r from-[#FFFDF9] via-[#FDF9F2] to-[#F7EFE5] p-5 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(120,80,30,0.07)] relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute top-4 right-4 w-40 h-40 opacity-20 pointer-events-none">
          <svg width="100%" height="100%" fill="none">
            <pattern id="dash-grid-pattern" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#8C5217" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dash-grid-pattern)" />
          </svg>
        </div>

        {/* Ambient Glow */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#F5E6D3]/60 blur-3xl rounded-full pointer-events-none" />

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5EAD9]/80 border border-amber-900/10 px-3 py-0.5 sm:px-3.5 sm:py-1 text-xs font-extrabold text-[#8C5217] mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C07E2B]" />
              <span>Workspace Overview</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#241C14] sm:text-4xl lg:text-5xl leading-tight">
              Keep your focus, <span className="bg-gradient-to-r from-[#D99A43] via-[#A26825] to-[#754415] bg-clip-text text-transparent">effortlessly</span>.
            </h1>
            <p className="mt-2.5 text-xs sm:text-base leading-relaxed text-[#574C40] font-medium">
              Your live notes, study tasks, and workspace modules are synced seamlessly so you can act immediately on what matters most.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button onClick={() => createNote("")} disabled={isCreatingNote} className="w-full sm:w-auto gap-2">
              <Plus className="w-4 h-4" />
              <span>{isCreatingNote ? "Creating..." : "Create Note"}</span>
            </Button>
            <Link
              href="/dashboard/tasks"
              className="inline-flex w-full items-center justify-center rounded-xl bg-[#F5EAD9] border border-amber-900/10 px-5 py-2.5 text-sm font-extrabold text-[#241C14] transition hover:bg-[#EADCC9] shadow-xs sm:w-auto"
            >
              Open Tasks
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Overview Grid (2x2 on Mobile Phone) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <Card
          onClick={() => router.push("/dashboard/notes")}
          className="bg-gradient-to-br from-[#FFF8EE] to-[#F5EAD9] border-amber-900/15 hover:border-amber-900/30 cursor-pointer transition-all duration-300 hover:shadow-md p-4 sm:p-6"
        >
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#8C5217]">Total Notes</p>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#F5EAD9] flex items-center justify-center text-[#8C5217] border border-amber-900/10">
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <h3 className="text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#9E6524] to-[#754415] bg-clip-text text-transparent">
            {isLoading ? "..." : notes.length}
          </h3>
          <p className="text-[10px] sm:text-xs font-semibold text-[#8C5217]/80 mt-1 sm:mt-2 truncate">
            {isLoading ? "Loading..." : `${recentNotes.length} touched recently`}
          </p>
        </Card>

        <Card
          onClick={() => router.push("/dashboard/tasks")}
          className="bg-gradient-to-br from-[#F4F9F4] to-[#E1EFE1] border-emerald-900/15 hover:border-emerald-900/30 cursor-pointer transition-all duration-300 hover:shadow-md p-4 sm:p-6"
        >
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#2D6A4F]">Completed</p>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#E1EFE1] flex items-center justify-center text-[#2D6A4F] border border-emerald-900/10">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <h3 className="text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#2D6A4F] to-[#1B4332] bg-clip-text text-transparent">
            {isLoading ? "..." : completedTasks.length}
          </h3>
          <p className="text-[10px] sm:text-xs font-semibold text-[#2D6A4F]/80 mt-1 sm:mt-2 truncate">
            {isLoading ? "Loading..." : `${openTasks.length} still open`}
          </p>
        </Card>

        <Card
          onClick={() => router.push("/dashboard/tasks?filter=today")}
          className="bg-gradient-to-br from-[#FDF4EE] to-[#F7E2D3] border-amber-900/15 hover:border-amber-900/30 cursor-pointer transition-all duration-300 hover:shadow-md p-4 sm:p-6"
        >
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#B85B28]">Due Today</p>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#F7E2D3] flex items-center justify-center text-[#B85B28] border border-amber-900/10">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <h3 className="text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#B85B28] to-[#8F3E16] bg-clip-text text-transparent">
            {isLoading ? "..." : dueTodayTasks.length}
          </h3>
          <p className="text-[10px] sm:text-xs font-semibold text-[#B85B28]/80 mt-1 sm:mt-2 truncate">
            {isLoading ? "Loading..." : overdueTasks.length > 0 ? `${overdueTasks.length} overdue` : "No overdue"}
          </p>
        </Card>

        <Card
          onClick={() => router.push("/dashboard/workspace")}
          className="bg-gradient-to-br from-[#FAF0F5] to-[#F2DDE8] border-purple-900/15 hover:border-purple-900/30 cursor-pointer transition-all duration-300 hover:shadow-md p-4 sm:p-6"
        >
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#7A3E65]">Active Spaces</p>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#F2DDE8] flex items-center justify-center text-[#7A3E65] border border-purple-900/10">
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <h3 className="text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#7A3E65] to-[#542845] bg-clip-text text-transparent">
            {isLoading ? "..." : workspace.length}
          </h3>
          <p className="text-[10px] sm:text-xs font-semibold text-[#7A3E65]/80 mt-1 sm:mt-2 truncate">
            {isLoading ? "Loading..." : `${inFocusTasks.length} in focus`}
          </p>
        </Card>
      </section>

      {/* Quick Actions & Workspace Hub */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-[#FFFDF9] to-[#F7EFE5] border border-amber-900/10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 h-full">
            <div>
              <h2 className="text-xl font-extrabold text-[#241C14] mb-1">
                Quick Actions
              </h2>
              <p className="text-xs font-semibold text-[#574C40]">
                Create and manage your productivity instantly.
              </p>
            </div>
            <div className="flex gap-2.5 mt-auto sm:mt-0 sm:self-center shrink-0">
              <Button onClick={() => createNote("")} disabled={isCreatingNote} className="whitespace-nowrap px-4 py-2.5 text-xs font-semibold">
                {isCreatingNote ? "Creating..." : "Create Note"}
              </Button>
              <Button variant="secondary" onClick={() => router.push("/dashboard/tasks")} className="whitespace-nowrap px-4 py-2.5 text-xs font-semibold">
                Add Task
              </Button>
            </div>
          </div>
        </Card>

        <Card
          onClick={() => router.push("/dashboard/workspace")}
          className="bg-gradient-to-br from-[#FFFDF9] to-[#F5EAD9] hover:from-[#FDF9F2] hover:to-[#EADCC9] cursor-pointer transition-all duration-300 hover:shadow-md border border-amber-900/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 h-full">
            <div className="flex-1">
              <h2 className="text-xl font-extrabold text-[#241C14] mb-1">
                Workspace Hub
              </h2>
              <p className="text-xs font-semibold text-[#574C40]">
                Manage your modules, subjects, and study chapters.
              </p>
            </div>
            <div className="mt-auto sm:mt-0">
              <Button variant="ghost" onClick={(e) => {
                e.stopPropagation();
                router.push("/dashboard/workspace");
              }} className="whitespace-nowrap bg-[#FFFDF9] border border-amber-900/10 hover:bg-[#F5EAD9]">
                View Workspace
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Notes & Activity + Upcoming Tasks */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#241C14]">
                Recent Notes & Activity
              </h2>
              <p className="text-xs font-semibold text-[#574C40] mt-0.5">
                Your latest note updates and study history.
              </p>
            </div>
            <Link href="/dashboard/notes" className="inline-flex items-center gap-1 text-xs font-extrabold text-[#8C5217] hover:text-[#64380E]">
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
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
                  className="block rounded-2xl border border-amber-900/10 bg-[#FFFDF9] p-4 transition hover:border-amber-900/25 hover:bg-[#F5EAD9]/40"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#241C14]">
                        {note.title?.trim() || "Untitled note"}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#8C5217]/70">
                        Updated {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                      </p>
                    </div>
                    <span className="inline-flex w-fit rounded-full bg-[#F5EAD9] border border-amber-900/10 px-3 py-1 text-xs font-extrabold text-[#8C5217]">
                      {note.status}
                    </span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-amber-900/20 bg-[#F5EAD9]/30 p-6 text-center text-sm font-medium text-[#574C40]">
                No notes created yet. Click "Create Note" to start building your study log.
              </div>
            )}
          </div>
        </Card>

        <Card className="rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#241C14]">Upcoming Tasks</h2>
              <p className="text-xs font-semibold text-[#574C40] mt-0.5">What is scheduled next across your spaces.</p>
            </div>
            <Link href="/dashboard/tasks/global?filter=today" className="inline-flex items-center gap-1 text-xs font-extrabold text-[#8C5217] hover:text-[#64380E]">
              <span>Open planner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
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
                    className="block rounded-2xl border border-amber-900/10 bg-[#FFFDF9] p-4 transition hover:border-amber-900/25 hover:bg-[#F5EAD9]/40"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#241C14]">{task.title}</p>
                        <div className="mt-2 flex flex-wrap gap-2 text-xs">
                          {task.space ? (
                            <span className="rounded-full bg-[#F5EAD9]/80 border border-amber-900/10 px-2.5 py-0.5 font-bold text-[#8C5217]">{task.space.name}</span>
                          ) : null}
                          {task.subject ? (
                            <span className="rounded-full bg-[#F5EAD9]/80 border border-amber-900/10 px-2.5 py-0.5 font-bold text-[#8C5217]">{task.subject.name}</span>
                          ) : null}
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className={`text-xs font-extrabold ${isLate ? "text-amber-800" : "text-[#8C5217]"}`}>
                          {dueDate ? format(dueDate, "MMM d, h:mm a") : "No due date"}
                        </p>
                        <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#574C40]">{task.priority}</p>
                      </div>
                    </div>
                  </Link>
                )
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-amber-900/20 bg-[#F5EAD9]/30 p-6 text-center text-sm font-medium text-[#574C40]">
                No scheduled tasks found. Create a task in the planner to organize your schedule.
              </div>
            )}
          </div>
        </Card>
      </section>
    </div>
  )
}
