// src/app/dashboard/page.tsx
"use client"

import { useRouter } from "next/navigation"
import Card from "./_components/ui/Card"
import Button from "./_components/ui/Button"

export default function DashboardPage() {
  const router = useRouter()

  const handleCreateNote = () => router.push("/dashboard/notes")
  const handleAddTask = () => router.push("/dashboard/tasks")
  const handleViewWorkspace = () => router.push("/dashboard/workspace")

  return (
    <div className="space-y-8 relative">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-100 to-transparent rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-100 to-transparent rounded-full blur-3xl opacity-20 animate-pulse-delayed" />
      </div>

      {/* ============================= */}
      {/* Stats Overview */}
      {/* ============================= */}

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <Card 
          onClick={() => router.push("/dashboard/notes")}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100"
        >
          <div className="mb-4">
            <p className="text-sm text-neutral-600 mb-2 font-medium">Total Notes</p>
            <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">12</h3>
          </div>
          <p className="text-xs text-neutral-500">Click to view all notes</p>
        </Card>

        <Card 
          onClick={() => router.push("/dashboard/tasks")}
          className="bg-gradient-to-br from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100"
        >
          <div className="mb-4">
            <p className="text-sm text-neutral-600 mb-2 font-medium">Tasks Completed</p>
            <h3 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">8</h3>
          </div>
          <p className="text-xs text-neutral-500">Great progress! Keep going</p>
        </Card>

        <Card 
          onClick={() => router.push("/dashboard/workspace")}
          className="bg-gradient-to-br from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100"
        >
          <div className="mb-4">
            <p className="text-sm text-neutral-600 mb-2 font-medium">Focus Hours</p>
            <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">14h</h3>
          </div>
          <p className="text-xs text-neutral-500">Excellent focus today!</p>
        </Card>

      </section>

      {/* ============================= */}
      {/* Quick Actions */}
      {/* ============================= */}

      <section>
        <Card className="bg-gradient-to-br from-slate-50 to-gray-50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">
                Quick Actions
              </h2>
              <p className="text-sm text-neutral-600">
                Create and manage your productivity faster.
              </p>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleCreateNote} className="animate-bounce-subtle">Create Note</Button>
              <Button variant="secondary" onClick={handleAddTask}>Add Task</Button>
            </div>

          </div>
        </Card>
      </section>

      {/* ============================= */}
      {/* Workspace */}
      {/* ============================= */}

      <section>
        <Card 
          onClick={handleViewWorkspace}
          className="bg-gradient-to-br from-violet-50 to-pink-50 hover:from-violet-100 hover:to-pink-100"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold text-neutral-900">
                  Workspace
                </h2>
              </div>
              <p className="text-sm text-neutral-600 ml-11">
                Manage your workspace, subjects, and chapters.
              </p>
            </div>

            <div>
              <Button variant="ghost" onClick={handleViewWorkspace}>View Workspace</Button>
            </div>

          </div>
        </Card>
      </section>

      {/* ============================= */}
      {/* Recent Activity */}
      {/* ============================= */}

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
          </div>
        </Card>
      </section>

    </div>
  )
}
