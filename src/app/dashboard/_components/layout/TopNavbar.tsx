"use client"

import Link from "next/link"
import { Dispatch, SetStateAction } from "react"
import { usePathname } from "next/navigation"

type Props = {
  collapsed: boolean
  setCollapsed: Dispatch<SetStateAction<boolean>>
  mobileNavOpen: boolean
  setMobileNavOpen: Dispatch<SetStateAction<boolean>>
}

export default function TopNavbar({
  collapsed,
  setCollapsed,
  mobileNavOpen,
  setMobileNavOpen,
}: Props) {
  const pathname = usePathname()
  const pageTitle = getPageTitle(pathname)

  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="rounded-xl border border-slate-200/80 p-2 transition-all duration-200 hover:bg-slate-50 lg:hidden"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
          >
            <MenuIcon />
          </button>

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="hidden rounded-xl border border-slate-200/80 p-2 transition-all duration-200 hover:bg-slate-50 lg:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <MenuIcon />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold tracking-tight text-[#17203A] sm:text-lg">
              {pageTitle}
            </h1>
            <p className="hidden text-xs text-[#64748B] sm:block mt-0.5">
              Your workspace is synced live instead of showing placeholder content.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Future AI Search Placeholder */}
          <div className="hidden md:flex items-center gap-2 border border-slate-200 bg-slate-50/50 hover:bg-slate-50 px-3 py-2 rounded-xl text-sm text-[#64748B] hover:text-[#17203A] transition-all duration-200 cursor-text">
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>Search or ask AI...</span>
          </div>

          <Link
            href="/dashboard/tasks/global?filter=today"
            className="hidden rounded-xl border border-slate-200 bg-white hover:bg-slate-50/80 px-4 py-2 text-sm font-medium text-slate-600 transition-all duration-200 md:inline-flex hover:shadow-sm"
          >
            Open planner
          </Link>

          {/* User Profile Menu */}
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-slate-50 transition-all duration-200 group cursor-pointer"
            title="User profile menu"
            aria-label="User profile menu"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#5B4BFF] to-[#8B5CF6] flex items-center justify-center text-white font-bold text-sm shadow-sm shadow-[#5B4BFF]/25">
              U
            </div>
            <span className="hidden sm:inline text-sm font-medium text-[#64748B] group-hover:text-[#17203A]">Profile</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/dashboard/notes")) return "Notes"
  if (pathname.startsWith("/dashboard/tasks")) return "Tasks"
  if (pathname.startsWith("/dashboard/analytics")) return "Analytics"
  if (pathname.startsWith("/dashboard/focus")) return "Focus Mode"
  if (pathname.startsWith("/dashboard/ai-summary")) return "AI Summary"
  if (pathname.startsWith("/dashboard/suggestions")) return "Smart Suggestions"
  if (pathname.startsWith("/dashboard/workspace")) return "Workspace"

  return "Dashboard"
}

function MenuIcon() {
  return (
    <svg
      className="h-5 w-5 text-neutral-700"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}
