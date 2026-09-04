"use client"

import { ReactNode, useEffect, useState } from "react"
import Sidebar from "./Sidebar"
import TopNavbar from "./TopNavbar"
import CommandPalette from "@/components/command/CommandPalette"

type Props = {
  children: ReactNode
}

export default function DashboardLayout({ children }: Props) {
  const [collapsed, setCollapsed] = useState<boolean>(false)
  const [mounted, setMounted] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true)
      const saved = localStorage.getItem("ff-sidebar-collapsed")
      if (saved !== null) {
        setCollapsed(saved === "true")
      }
    }, 0)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("ff-sidebar-collapsed", String(collapsed))
    }
  }, [collapsed, mounted])

  if (!mounted) {
    return (
      <div className="h-screen bg-[#FAF6F0] text-[#241C14] lg:flex overflow-hidden relative">
        <div className="hidden lg:flex w-[260px] flex-col border-r border-amber-900/10 bg-[#FAF6F0] h-full shrink-0" />
        <div className="flex-1 flex flex-col h-full">
          <div className="h-16 border-b border-amber-900/10 bg-[#FFFDF9]/85 w-full" />
          <div className="flex-1 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8" />
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen bg-[#F8F9FC] text-[#17203A] lg:flex overflow-hidden relative">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-gradient-to-bl from-indigo-200/15 to-transparent rounded-full blur-3xl opacity-40 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-gradient-to-tr from-violet-200/15 to-transparent rounded-full blur-3xl opacity-40 animate-pulse-delayed" />
        <div className="absolute top-1/3 left-1/3 w-[35rem] h-[35rem] bg-gradient-to-tr from-blue-200/10 to-transparent rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: "1.5s" }} />
      </div>

      {/* Main Sidebar (Desktop + Mobile Drawer) */}
      <Sidebar
        collapsed={collapsed}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
      />

      {/* Mobile Drawer Backdrop Overlay */}
      {mobileNavOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-30 bg-[#241C14]/40 backdrop-blur-sm transition-opacity lg:hidden"
        />
      ) : null}

      <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
        <TopNavbar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
        />

        <main className="flex-1 overflow-y-auto w-full">
          {children}
        </main>
      </div>

      {/* Global Command Palette Modal */}
      <CommandPalette />
    </div>
  )
}
