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
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="rounded-lg p-2 transition-colors hover:bg-neutral-100 lg:hidden"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
          >
            <MenuIcon />
          </button>

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="hidden rounded-lg p-2 transition-colors hover:bg-neutral-100 lg:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <MenuIcon />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold tracking-tight text-neutral-900 sm:text-lg">
              {pageTitle}
            </h1>
            <p className="hidden text-sm text-neutral-500 sm:block">
              Your workspace is synced live instead of showing placeholder content.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/dashboard/tasks/global?filter=today"
            className="hidden rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-600 transition hover:bg-neutral-200 md:inline-flex"
          >
            Open planner
          </Link>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-300 text-sm font-medium text-neutral-700">
            U
          </div>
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
