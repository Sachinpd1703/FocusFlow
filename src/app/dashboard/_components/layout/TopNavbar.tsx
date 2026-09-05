"use client"

import Link from "next/link"
import { Dispatch, SetStateAction } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, Search } from "lucide-react"
import { triggerCommandPalette } from "@/components/command/useCommandPalette"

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
    <header className="sticky top-0 z-20 border-b border-amber-900/10 bg-[#FFFDF9]/85 backdrop-blur-md">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-amber-900/15 bg-[#F5EAD9] p-2 text-[#241C14] hover:bg-[#EADCC9] shadow-xs transition-all active:scale-95 lg:hidden"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Desktop Sidebar Collapse Toggle */}
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="hidden rounded-xl border border-amber-900/10 bg-[#F5EAD9]/50 p-2 text-[#241C14] hover:bg-[#F5EAD9] transition-colors lg:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-base font-extrabold tracking-tight text-[#241C14] sm:text-lg">
              {pageTitle}
            </h1>
            <p className="hidden text-xs text-[#8C5217]/75 font-semibold sm:block">
              Your workspace is synced live instead of showing placeholder content.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Interactive Command Palette Search Button */}
          <button
            type="button"
            onClick={triggerCommandPalette}
            className="flex items-center gap-2.5 bg-[#F5EAD9]/60 hover:bg-[#F5EAD9] border border-amber-900/15 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#8C5217] transition-all shadow-2xs group active:scale-95"
            title="Open Command Palette (Cmd+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#D99A43] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Search or command...</span>
            <span className="sm:hidden">Search...</span>
            <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-extrabold text-[#8C5217] bg-[#FFFDF9] border border-amber-900/15 rounded-md shadow-2xs">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/dashboard/tasks/global?filter=today"
            className="hidden rounded-full bg-[#F5EAD9] border border-amber-900/10 px-3.5 py-1.5 text-xs font-extrabold text-[#8C5217] transition hover:bg-[#EADCC9] md:inline-flex"
          >
            Open planner
          </Link>

          {/* User Profile Menu */}
          <button
            className="flex items-center gap-2.5 px-2.5 py-1 rounded-full hover:bg-[#F5EAD9]/60 transition-colors group"
            title="User profile menu"
            aria-label="User profile menu"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#D99A43] to-[#8C5217] flex items-center justify-center text-white font-extrabold text-xs shadow-xs">
              U
            </div>
            <span className="hidden sm:inline text-xs font-bold text-[#241C14] group-hover:text-[#8C5217]">Profile</span>
          </button>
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
