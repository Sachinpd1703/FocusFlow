"use client"

import Link from "next/link"
import { Dispatch, SetStateAction } from "react"
import { usePathname, useRouter } from "next/navigation"
import SidebarGroup from "./SidebarGroup"

type Props = {
  collapsed: boolean
  mobileNavOpen: boolean
  setMobileNavOpen: Dispatch<SetStateAction<boolean>>
}

export default function Sidebar({
  collapsed,
  mobileNavOpen,
  setMobileNavOpen,
}: Props) {
  const pathname = usePathname()
  const isCollapsed = collapsed && !mobileNavOpen
  const closeMobileNav = () => setMobileNavOpen(false)

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-white/10 bg-[#0a1128] backdrop-blur-md transition-transform duration-200 ease-in-out lg:static lg:z-auto ${
        mobileNavOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      } ${isCollapsed ? "lg:w-[80px]" : "lg:w-[260px]"}`}
    >
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        <Link
          href="/dashboard"
          onClick={closeMobileNav}
          className="flex items-center gap-3 rounded-lg transition-all hover:bg-white/5 px-3 py-2 w-full"
          aria-label="Go to dashboard home"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">F</div>
          {!isCollapsed && (
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-300 to-pink-300 bg-clip-text text-transparent">
              FocusFlow
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="rounded-lg p-2 transition-colors hover:bg-white/10 lg:hidden"
          aria-label="Close navigation"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-6 space-y-8">
        <SidebarGroup
          title="Workspace"
          pathname={pathname}
          items={[
            {
              label: "Dashboard",
              href: "/dashboard",
              icon: HomeIcon,
            },
            {
              label: "Notes",
              href: "/dashboard/notes",
              icon: FileIcon,
            },
            {
              label: "Tasks",
              href: "/dashboard/tasks",
              icon: CheckIcon,
            },
            {
              label: "WorkSpace",
              href: "/dashboard/workspace",
              icon: CheckIcon,
            },
          ]}
          collapsed={isCollapsed}
          onNavigate={closeMobileNav}
        />

        <SidebarGroup
          title="AI Tools"
          pathname={pathname}
          items={[
            {
              label: "AI Summary",
              href: "/dashboard/ai-summary",
              icon: SparkleIcon,
            },
            {
              label: "Smart Suggestions",
              href: "/dashboard/suggestions",
              icon: LightbulbIcon,
            },
          ]}
          collapsed={isCollapsed}
          onNavigate={closeMobileNav}
        />

        <SidebarGroup
          title="Insights"
          pathname={pathname}
          items={[
            {
              label: "Analytics",
              href: "/dashboard/analytics",
              icon: ChartIcon,
            },
            {
              label: "Focus Mode",
              href: "/dashboard/focus",
              icon: TimerIcon,
            },
          ]}
          collapsed={isCollapsed}
          onNavigate={closeMobileNav}
        />
      </div>
      
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-semibold">U</div>
          {!isCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">User</p>
              <p className="text-xs text-slate-400">Free Plan</p>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <div className="mt-3 flex justify-center rounded-md hover:bg-white/5">
            <LogoutButton />
          </div>
        )}
      </div>
    </aside>
  )
}

function HomeIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-6v-6H10v6H4a1 1 0 01-1-1v-9.5z" />
    </svg>
  )
}

function FileIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M7 3h7l5 5v13H7z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M5 13l4 4L19 7" />
    </svg>
  )
}

function SparkleIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z" />
    </svg>
  )
}

function LightbulbIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12c1 1 2 2 2 4h4c0-2 1-3 2-4a7 7 0 00-4-12z" />
    </svg>
  )
}

function ChartIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />
    </svg>
  )
}

function TimerIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 13l4-2M9 2h6" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5 text-slate-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

function LogoutButton() {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      router.push("/")
    } catch (err) {
      console.error("Logout failed", err)
    }
  }

  return (
    <button
      onClick={handleLogout}
      className="w-full py-1 text-center text-sm text-red-400 hover:text-red-300"
    >
      Logout
    </button>
  )
}
