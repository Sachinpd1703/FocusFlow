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
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem("ff-sidebar-collapsed", String(collapsed))
  }, [collapsed])

  return (
    <div className="h-screen bg-neutral-50 text-neutral-900 lg:flex overflow-hidden">
      <Sidebar
        collapsed={collapsed}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
      />

      {mobileNavOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-30 bg-neutral-950/35 lg:hidden"
        />
      ) : null}

      <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
        <TopNavbar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
        />

        <main className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
