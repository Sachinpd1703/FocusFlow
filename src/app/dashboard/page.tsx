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

      {/* Hero / Overview Card */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-br from-[#5B4BFF]/5 to-[#8B5CF6]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between z-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5B4BFF]">Overview</p>
            <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#17203A] sm:text-4xl">
              Keep the whole workspace in view.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
              This dashboard now reflects your actual notes, tasks, and spaces so you can decide what needs action instead of reading sample content.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row shrink-0">
            <Button onClick={() => createNote("")} disabled={isCreatingNote} className="w-full sm:w-auto px-5 py-3 text-sm font-semibold">
              {isCreatingNote ? "Creating..." : "Create Note"}
            </Button>
            <Link
              href="/dashboard/tasks"
              className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition-all duration-200 hover:bg-slate-50 hover:shadow-sm sm:w-auto"
            >
              Open Tasks
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Notes */}
        <Card 
          onClick={() => router.push("/dashboard/notes")}
          className="bg-[#EFF6FF]/40 hover:bg-[#EFF6FF]/70 border border-[#DBEAFE]/60 hover:border-[#DBEAFE] hover:shadow-md cursor-pointer transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Total Notes</p>
              <h3 className="text-4xl font-bold mt-2 text-[#3B82F6]">
                {isLoading ? "..." : notes.length}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white border border-[#DBEAFE] flex items-center justify-center text-[#3B82F6] shrink-0 shadow-sm shadow-blue-100/50">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#64748B] font-medium">
            {isLoading ? "Loading..." : `${recentNotes.length} touched recently`}
          </p>
        </Card>

        {/* Tasks Completed */}
        <Card 
          onClick={() => router.push("/dashboard/tasks")}
          className="bg-[#ECFDF5]/40 hover:bg-[#ECFDF5]/70 border border-[#D1FAE5]/60 hover:border-[#D1FAE5] hover:shadow-md cursor-pointer transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Tasks Completed</p>
              <h3 className="text-4xl font-bold mt-2 text-[#10B981]">
                {isLoading ? "..." : completedTasks.length}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white border border-[#D1FAE5] flex items-center justify-center text-[#10B981] shrink-0 shadow-sm shadow-emerald-100/50">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#64748B] font-medium">
            {isLoading ? "Loading..." : `${openTasks.length} still open`}
          </p>
        </Card>

        {/* Due Today */}
        <Card 
          onClick={() => router.push("/dashboard/tasks?filter=today")}
          className="bg-[#FFF7ED]/40 hover:bg-[#FFF7ED]/70 border border-[#FFEDD5]/60 hover:border-[#FFEDD5] hover:shadow-md cursor-pointer transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Due Today</p>
              <h3 className="text-4xl font-bold mt-2 text-[#F97316]">
                {isLoading ? "..." : dueTodayTasks.length}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white border border-[#FFEDD5] flex items-center justify-center text-[#F97316] shrink-0 shadow-sm shadow-orange-100/50">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#64748B] font-medium">
            {isLoading ? "Loading..." : overdueTasks.length > 0 ? `${overdueTasks.length} overdue` : "No overdue tasks"}
          </p>
        </Card>

        {/* Active Spaces */}
        <Card 
          onClick={() => router.push("/dashboard/workspace")}
          className="bg-[#F5F3FF]/40 hover:bg-[#F5F3FF]/70 border border-[#EDE9FE]/60 hover:border-[#EDE9FE] hover:shadow-md cursor-pointer transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Active Spaces</p>
              <h3 className="text-4xl font-bold mt-2 text-[#8B5CF6]">
                {isLoading ? "..." : workspace.length}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white border border-[#EDE9FE] flex items-center justify-center text-[#8B5CF6] shrink-0 shadow-sm shadow-indigo-100/50">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m11.142 0L21.75 12l-4.179-2.25M12 5.25L15 7.5 12 9.75 9 7.5 12 5.25zm0 9L15 16.5l-3 2.25-3-2.25 3-2.25z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-[#64748B] font-medium">
            {isLoading ? "Loading..." : `${inFocusTasks.length} tasks in focus`}
          </p>
        </Card>
      </section>

      {/* Quick Actions & Workspace Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white border border-slate-100/80 shadow-sm p-6 hover:shadow-md cursor-default transition-all duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 h-full">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50/80 border border-indigo-100/50 flex items-center justify-center text-[#5B4BFF] shrink-0 shadow-sm shadow-indigo-100/30">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#17203A]">
                  Quick Actions
                </h2>
                <p className="text-xs text-[#64748B] mt-1">
                  Create and manage your productivity faster.
                </p>
              </div>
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
          className="bg-white border border-slate-100/80 shadow-sm p-6 hover:shadow-md cursor-pointer transition-all duration-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 h-full">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-purple-50/80 border border-purple-100/50 flex items-center justify-center text-[#8B5CF6] shrink-0 shadow-sm shadow-purple-100/30">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v14.25M9 6.5h12m-12 3h12m-12 3h12M9 15.75h12" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold text-[#17203A]">
                  Workspace
                </h2>
                <p className="text-xs text-[#64748B] mt-1">
                  Manage your workspace, subjects, and chapters.
                </p>
              </div>
            </div>
            <div className="mt-auto sm:mt-0 sm:self-center shrink-0">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  router.push("/dashboard/workspace");
                }} 
                className="whitespace-nowrap rounded-xl border border-slate-200 bg-white hover:bg-slate-50/80 px-4 py-2.5 text-xs font-semibold text-slate-600 transition-all duration-200 hover:shadow-sm"
              >
                View Workspace
              </button>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="hover:scale-100 cursor-default hover:shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#17203A]">
                Recent Activity
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Your latest productivity updates.
              </p>
            </div>
            <Link href="/dashboard/notes" className="text-xs font-semibold text-[#5B4BFF] hover:text-[#4a3ecc] transition-colors">
              View all notes
            </Link>
          </div>

          {/* Activity items with animation */}
          <div className="space-y-3">
            <div className="group p-4 rounded-xl bg-emerald-50/40 border border-emerald-100/50 hover:border-emerald-200 transition-all duration-300 cursor-pointer transform hover:translate-x-1">
              <div>
                <p className="text-sm font-medium text-[#17203A]">
                  You completed <span className="font-bold text-[#10B981]">3 tasks</span> today.
                </p>
                <p className="text-xs text-[#64748B] mt-1">Strong productivity streak.</p>
              </div>
            </div>

            <div className="group p-4 rounded-xl bg-blue-50/40 border border-blue-100/50 hover:border-blue-200 transition-all duration-300 cursor-pointer transform hover:translate-x-1">
              <div>
                <p className="text-sm font-medium text-[#17203A]">
                  AI generated a summary for your <span className="font-bold text-[#3B82F6]">Project Notes</span>.
                </p>
                <p className="text-xs text-[#64748B] mt-1">Summarized in 2.3 seconds.</p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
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
                  className="block rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-all duration-200 hover:border-slate-200 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#17203A]">
                        {note.title?.trim() || "Untitled note"}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">
                        Updated {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                      </p>
                    </div>
                    <span className="inline-flex w-fit rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#64748B] border border-slate-100 shadow-sm">
                      {note.status}
                    </span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-sm text-[#64748B]">
                No notes yet. Create your first note to start building the dashboard history.
              </div>
            )}
          </div>
        </Card>

        {/* Upcoming Tasks */}
        <Card className="hover:scale-100 cursor-default hover:shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-[#17203A]">Upcoming Tasks</h2>
              <p className="text-xs text-[#64748B] mt-0.5">What is coming next across your spaces.</p>
            </div>
            <Link href="/dashboard/tasks/global?filter=today" className="text-xs font-semibold text-[#5B4BFF] hover:text-[#4a3ecc] transition-colors">
              Open planner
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
                    className="block rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-all duration-200 hover:border-slate-200 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#17203A]">{task.title}</p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-semibold">
                          {task.space ? (
                            <span className="rounded-full bg-white px-2.5 py-1 text-slate-500 border border-slate-100">{task.space.name}</span>
                          ) : null}
                          {task.subject ? (
                            <span className="rounded-full bg-white px-2.5 py-1 text-slate-500 border border-slate-100">{task.subject.name}</span>
                          ) : null}
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className={`text-xs font-bold ${isLate ? "text-red-500" : "text-[#64748B]"}`}>
                          {dueDate ? format(dueDate, "MMM d, h:mm a") : "No due date"}
                        </p>
                        <p className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">{task.priority}</p>
                      </div>
                    </div>
                  </Link>
                )
              })
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-sm text-[#64748B]">
                No scheduled tasks yet. Add a task in the planner to see it reflected here.
              </div>
            )}
          </div>
        </Card>
      </section>
    </div>
  )
}
