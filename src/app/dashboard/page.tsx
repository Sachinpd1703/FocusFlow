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
    <div className="space-y-8">

      {/* ============================= */}
      {/* 1️ - Stats Overview */}
      {/* ============================= */}

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <Card onClick={() => router.push("/dashboard/notes")}>
          <p className="text-sm text-neutral-500 mb-2">Total Notes</p>
          <h3 className="text-2xl font-semibold text-neutral-900">12</h3>
        </Card>

        <Card onClick={() => router.push("/dashboard/tasks")}>
          <p className="text-sm text-neutral-500 mb-2">Tasks Completed</p>
          <h3 className="text-2xl font-semibold text-neutral-900">8</h3>
        </Card>

        <Card onClick={() => router.push("/dashboard/workspace")}>
          <p className="text-sm text-neutral-500 mb-2">Focus Hours</p>
          <h3 className="text-2xl font-semibold text-neutral-900">14h</h3>
        </Card>

      </section>

      {/* ============================= */}
      {/* 2️ - Quick Actions */}
      {/* ============================= */}

      <section>
        <Card>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            
            <div>
              <h2 className="text-lg font-semibold text-neutral-900 mb-1">
                Quick Actions
              </h2>
              <p className="text-sm text-neutral-500">
                Create and manage your productivity faster.
              </p>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleCreateNote}>Create Note</Button>
              <Button variant="secondary" onClick={handleAddTask}>Add Task</Button>
            </div>

          </div>
        </Card>
      </section>

      {/* ============================= */}
      {/* 3️ - Workspace */}
      {/* ============================= */}

      <section>
        <Card onClick={handleViewWorkspace}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            
            <div>
              <h2 className="text-lg font-semibold text-neutral-900 mb-1">
                Workspace
              </h2>
              <p className="text-sm text-neutral-500">
                Manage your workspace, subjects, and chapters.
              </p>
            </div>

            <div>
              <Button variant="ghost">View Workspace →</Button>
            </div>

          </div>
        </Card>
      </section>

      {/* ============================= */}
      {/* 4️ - Recent Activity */}
      {/* ============================= */}

      <section>
        <Card>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-neutral-900">
              Recent Activity
            </h2>
            <p className="text-sm text-neutral-500">
              Your latest productivity updates.
            </p>
          </div>

          {/* Placeholder content */}
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 hover:bg-neutral-100 transition-colors cursor-pointer">
              <p className="text-sm text-neutral-700">
                You completed <span className="font-medium">3 tasks</span> today.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 hover:bg-neutral-100 transition-colors cursor-pointer">
              <p className="text-sm text-neutral-700">
                AI generated a summary for your <span className="font-medium">Project Notes</span>.
              </p>
            </div>
          </div>
        </Card>
      </section>

    </div>
  )
}