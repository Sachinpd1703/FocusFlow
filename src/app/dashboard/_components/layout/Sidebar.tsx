// src/app/dashboard/_components/layout/Sidebar.tsx

"use client"

import Link from "next/link"
import { Dispatch, SetStateAction } from "react"
import { usePathname, useRouter } from "next/navigation"
import SidebarGroup from "./SidebarGroup"

type Props = {
  collapsed: boolean
  setCollapsed: Dispatch<SetStateAction<boolean>>
}

export default function Sidebar({ collapsed }: Props) {
  const pathname = usePathname()

  return (
    <aside
      className={`
        ${collapsed ? "w-[80px]" : "w-[260px]"}
        bg-white
        border-r border-neutral-200
        transition-all duration-200 ease-in-out
        flex flex-col
      `}
    >
      {/* Logo Area */}
      <div className="h-16 flex items-center px-4 border-b border-neutral-200">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-lg transition-all hover:bg-indigo-50 px-3 py-2 w-full"
          aria-label="Go to dashboard home"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-700 flex items-center justify-center text-white font-bold flex-shrink-0">F</div>
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-indigo-700 bg-clip-text text-transparent">
              FocusFlow
            </span>
          )}
        </Link>
      </div>

      {/* Navigation */}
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
          collapsed={collapsed}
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
          collapsed={collapsed}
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
          collapsed={collapsed}
        />
      </div>
      
      <div className="border-t border-neutral-200 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-neutral-300" />
          {!collapsed && (
            <div>
              <p className="text-sm font-medium">User</p>
              <p className="text-xs text-neutral-500">Free Plan</p>
            </div>
          )}
        </div>
        {!collapsed && (
          <div className="mt-3 flex justify-center hover:bg-gray-100 rounded-md">
            <LogoutButton />
          </div>
        )}
      </div>
    </aside>
  )
}

/* ------------------ */
/* Placeholder Icons  */
/* ------------------ */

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

function LogoutButton() {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full text-center text-sm text-red-600 hover:text-red-700"
    >
      Logout
    </button>
  );
}

function TimerIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 13l4-2M9 2h6" />
    </svg>
  )
}
