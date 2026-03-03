// src/app/dashboard/_components/layout/DashboardLayout.tsx
"use client"

import { ReactNode, useEffect, useState } from "react"
import Sidebar from "./Sidebar"
import TopNavbar from "./TopNavbar"

type Props = {
  children: ReactNode
}

export default function DashboardLayout({ children }: Props) {
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false
    return localStorage.getItem("ff-sidebar-collapsed") === "true"
  })

  // Persist whenever it changes
  useEffect(() => {
    localStorage.setItem("ff-sidebar-collapsed", String(collapsed))
  }, [collapsed])

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 flex">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className="flex flex-col flex-1">
        <TopNavbar collapsed={collapsed} setCollapsed={setCollapsed} />

        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}