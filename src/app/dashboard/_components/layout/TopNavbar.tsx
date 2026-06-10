// src/app/dashboard/_components/layout/TopNavbar.tsx

"use client"

import { usePathname } from "next/navigation"
import { Dispatch, SetStateAction } from "react"

type Props = {
  collapsed: boolean
  setCollapsed: Dispatch<SetStateAction<boolean>>
}

export default function TopNavbar({ collapsed, setCollapsed }: Props) {
  const pathname = usePathname()

  const pageTitle = getPageTitle(pathname)

  return (
    <header className="h-16 bg-white border-b border-neutral-200 px-6 flex items-center justify-between">
      
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Collapse Toggle */}
        <button 
          onClick={() => setCollapsed((prev) => !prev)}
          className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
          title="Toggle sidebar"
          aria-label="Toggle sidebar"
        >
          <MenuIcon />
        </button>

        {/* Page Title */}
        <h1 className="text-lg font-semibold tracking-tight text-neutral-900">
          {pageTitle}
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        
        {/* Future AI Search Placeholder */}
        <div className="hidden md:flex items-center bg-neutral-100 px-3 py-1.5 rounded-lg text-sm text-neutral-500 hover:bg-neutral-200 transition-colors cursor-text">
          Search or ask AI...
        </div>

        {/* User Profile Menu */}
        <button 
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-neutral-100 transition-colors group"
          title="User profile menu"
          aria-label="User profile menu"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
            A
          </div>
          <span className="hidden sm:inline text-sm font-medium text-neutral-700 group-hover:text-neutral-900">Profile</span>
        </button>
      </div>
    </header>
  )
}

/* ------------------ */
/* Page Title Logic   */
/* ------------------ */

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/dashboard/notes")) return "Notes"
  if (pathname.startsWith("/dashboard/tasks")) return "Tasks"
  if (pathname.startsWith("/dashboard/analytics")) return "Analytics"
  if (pathname.startsWith("/dashboard/focus")) return "Focus Mode"
  if (pathname.startsWith("/dashboard/ai-summary")) return "AI Summary"
  if (pathname.startsWith("/dashboard/suggestions")) return "Smart Suggestions"

  return "Dashboard"
}

/* ------------------ */
/* Placeholder Icon   */
/* ------------------ */

function MenuIcon() {
  return (
    <svg
      className="w-5 h-5 text-neutral-700"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}