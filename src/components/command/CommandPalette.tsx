"use client"

import { useState, useEffect, useRef, useMemo, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  Search,
  X,
  Sparkles,
  Clock,
  CheckSquare,
  FileText,
  LayoutDashboard,
  BarChart2,
  Folder,
  ArrowRight,
  CornerDownLeft,
  BookOpen,
  Calendar,
} from "lucide-react"

import { useCommandPalette } from "./useCommandPalette"
import { useAllNotes } from "@/features/notes/queries/notesQueries"
import { useGlobalTasks } from "@/features/tasks/api"
import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries"

type CommandCategory = "ACTIONS" | "NAV" | "NOTES" | "TASKS" | "SPACES"

interface CommandItem {
  id: string
  title: string
  subtitle?: string
  category: CommandCategory
  categoryLabel: string
  icon: React.ElementType
  badge?: string
  badgeColor?: string
  onSelect: () => void
}

export default function CommandPalette() {
  const { isOpen, close } = useCommandPalette()
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  // Fetch Live Workspace Data
  const { data: notes = [] } = useAllNotes()
  const { data: tasks = [] } = useGlobalTasks("ALL_ACTIVE", false)
  const { data: spaces = [] } = useWorkspace()

  // Reset state on open
  useEffect(() => {
    if (isOpen) {
      setQuery("")
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  // Build command list based on static actions + dynamic data
  const items = useMemo(() => {
    const list: CommandItem[] = []

    // 1. Quick Actions
    list.push(
      {
        id: "action-focus",
        title: "Start Pomodoro Focus Timer",
        subtitle: "Enter zen mode with ambient sounds and spotlight task",
        category: "ACTIONS",
        categoryLabel: "Quick Actions",
        icon: Clock,
        badge: "Focus Mode",
        badgeColor: "bg-amber-500/10 text-amber-700 border-amber-500/20",
        onSelect: () => {
          router.push("/dashboard/focus")
          close()
        },
      },
      {
        id: "action-today-tasks",
        title: "Open Today's Planner",
        subtitle: "View tasks scheduled for today",
        category: "ACTIONS",
        categoryLabel: "Quick Actions",
        icon: Calendar,
        badge: "Planner",
        badgeColor: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
        onSelect: () => {
          router.push("/dashboard/tasks/global?filter=today")
          close()
        },
      },
      {
        id: "action-new-note",
        title: "Create New Draft Note",
        subtitle: "Start writing a study document or lecture note",
        category: "ACTIONS",
        categoryLabel: "Quick Actions",
        icon: Sparkles,
        badge: "Notes",
        badgeColor: "bg-blue-500/10 text-blue-700 border-blue-500/20",
        onSelect: () => {
          router.push("/dashboard/notes")
          close()
        },
      }
    )

    // 2. Navigation
    list.push(
      {
        id: "nav-dashboard",
        title: "Dashboard Overview",
        subtitle: "Main workspace dashboard",
        category: "NAV",
        categoryLabel: "Navigation",
        icon: LayoutDashboard,
        onSelect: () => {
          router.push("/dashboard")
          close()
        },
      },
      {
        id: "nav-notes",
        title: "Notes & Google Drive Docs",
        subtitle: "Browse study notes and organize chapters",
        category: "NAV",
        categoryLabel: "Navigation",
        icon: FileText,
        onSelect: () => {
          router.push("/dashboard/notes")
          close()
        },
      },
      {
        id: "nav-tasks",
        title: "Tasks & Kanban Board",
        subtitle: "Drag-and-drop task management",
        category: "NAV",
        categoryLabel: "Navigation",
        icon: CheckSquare,
        onSelect: () => {
          router.push("/dashboard/tasks/global")
          close()
        },
      },
      {
        id: "nav-analytics",
        title: "Analytics & Study Velocity",
        subtitle: "Metrics and productivity AI insights",
        category: "NAV",
        categoryLabel: "Navigation",
        icon: BarChart2,
        onSelect: () => {
          router.push("/dashboard/analytics")
          close()
        },
      },
      {
        id: "nav-workspace",
        title: "Workspace Structure",
        subtitle: "Manage Spaces, Subjects & Chapters",
        category: "NAV",
        categoryLabel: "Navigation",
        icon: Folder,
        onSelect: () => {
          router.push("/dashboard/workspace")
          close()
        },
      }
    )

    // 3. Dynamic Notes
    notes.slice(0, 10).forEach((n) => {
      list.push({
        id: `note-${n.id}`,
        title: n.title || "Untitled Note",
        subtitle: `Status: ${n.status.toLowerCase()}`,
        category: "NOTES",
        categoryLabel: "Notes",
        icon: FileText,
        badge: "Note",
        badgeColor: "bg-amber-900/10 text-[#8C5217] border-amber-900/15",
        onSelect: () => {
          router.push(`/dashboard/notes/${n.id}`)
          close()
        },
      })
    })

    // 4. Dynamic Tasks
    tasks.slice(0, 10).forEach((t) => {
      list.push({
        id: `task-${t.id}`,
        title: t.title,
        subtitle: t.space ? `Space: ${t.space.name}` : "Global Task",
        category: "TASKS",
        categoryLabel: "Tasks",
        icon: CheckSquare,
        badge: t.priority,
        badgeColor:
          t.priority === "HIGH"
            ? "bg-rose-500/10 text-rose-700 border-rose-500/20"
            : t.priority === "MEDIUM"
            ? "bg-amber-500/10 text-amber-700 border-amber-500/20"
            : "bg-slate-500/10 text-slate-700 border-slate-500/20",
        onSelect: () => {
          router.push("/dashboard/tasks/global")
          close()
        },
      })
    })

    // 5. Spaces & Subjects
    spaces.forEach((s) => {
      list.push({
        id: `space-${s.id}`,
        title: `${s.name} Space`,
        subtitle: `Type: ${s.type}`,
        category: "SPACES",
        categoryLabel: "Spaces & Subjects",
        icon: BookOpen,
        badge: s.type,
        badgeColor: "bg-purple-500/10 text-purple-700 border-purple-500/20",
        onSelect: () => {
          router.push(`/dashboard/notes?spaceId=${s.id}`)
          close()
        },
      })

      s.subjects?.forEach((subj) => {
        list.push({
          id: `subject-${subj.id}`,
          title: subj.name,
          subtitle: `Subject in ${s.name}`,
          category: "SPACES",
          categoryLabel: "Spaces & Subjects",
          icon: BookOpen,
          badge: "Subject",
          badgeColor: "bg-indigo-500/10 text-indigo-700 border-indigo-500/20",
          onSelect: () => {
            router.push(`/dashboard/notes?subjectId=${subj.id}`)
            close()
          },
        })
      })
    })

    return list
  }, [notes, tasks, spaces, router, close])

  // Filter items by query
  const filteredItems = useMemo(() => {
    if (!query.trim()) return items
    const q = query.toLowerCase().trim()
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        item.categoryLabel.toLowerCase().includes(q)
    )
  }, [items, query])

  // Adjust selected index when list changes
  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  // Keyboard navigation inside list
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (filteredItems.length === 0) return

      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length)
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
      } else if (e.key === "Enter") {
        e.preventDefault()
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].onSelect()
        }
      }
    },
    [filteredItems, selectedIndex]
  )

  // Scroll active item into view
  useEffect(() => {
    if (!listRef.current) return
    const activeEl = listRef.current.children[selectedIndex] as HTMLElement
    if (activeEl) {
      activeEl.scrollIntoView({ block: "nearest" })
    }
  }, [selectedIndex])

  if (!isOpen) return null

  // Group filtered items by category label
  const groupedItems = filteredItems.reduce((acc, item, index) => {
    const label = item.categoryLabel
    if (!acc[label]) acc[label] = []
    acc[label].push({ item, globalIndex: index })
    return acc
  }, {} as Record<string, { item: CommandItem; globalIndex: number }[]>)

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#241C14]/60 backdrop-blur-md animate-fade-in">
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={close} />

      {/* Main Glassmorphic Modal Box */}
      <div
        className="relative w-full max-w-2xl bg-[#FFFDF9] border border-[#D99A43]/30 shadow-2xl rounded-3xl overflow-hidden flex flex-col max-h-[80vh] z-10 transition-all transform scale-100"
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-amber-900/10 bg-[#FAF6F0]/80">
          <Search className="w-5 h-5 text-[#8C5217] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, search notes, tasks, or subjects..."
            className="flex-1 bg-transparent text-sm sm:text-base font-medium text-[#241C14] placeholder-[#8C5217]/50 focus:outline-none"
          />
          {query ? (
            <button
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-[#8C5217]/60 hover:text-[#241C14] hover:bg-amber-900/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold text-[#8C5217] bg-[#F5EAD9] border border-amber-900/15 rounded-lg shadow-2xs">
              ESC
            </kbd>
          )}
        </div>

        {/* Command Items List */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-3 space-y-4 max-h-[60vh] custom-scrollbar">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F5EAD9] text-[#8C5217] flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-[#241C14]">No results found</p>
              <p className="text-xs text-[#8C5217]/70">
                Try searching for something else like <span className="font-semibold text-[#D99A43]">Focus</span>, <span className="font-semibold text-[#D99A43]">Tasks</span>, or your note titles.
              </p>
            </div>
          ) : (
            Object.entries(groupedItems).map(([categoryLabel, group]) => (
              <div key={categoryLabel} className="space-y-1">
                <div className="px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#8C5217]/70">
                  {categoryLabel}
                </div>
                <div className="space-y-1">
                  {group.map(({ item, globalIndex }) => {
                    const isSelected = globalIndex === selectedIndex
                    const IconComponent = item.icon

                    return (
                      <button
                        key={item.id}
                        onClick={item.onSelect}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-left transition-all group ${
                          isSelected
                            ? "bg-gradient-to-r from-[#F5EAD9] to-[#FAF6F0] border border-amber-900/15 shadow-xs text-[#241C14]"
                            : "hover:bg-[#FAF6F0]/60 text-[#241C14]/80"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? "bg-[#D99A43] text-white shadow-2xs"
                                : "bg-amber-900/5 text-[#8C5217]"
                            }`}
                          >
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs sm:text-sm font-bold truncate">
                                {item.title}
                              </span>
                              {item.badge && (
                                <span
                                  className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full border ${item.badgeColor}`}
                                >
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            {item.subtitle && (
                              <p className="text-[11px] text-[#8C5217]/70 truncate font-medium">
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {isSelected ? (
                          <div className="flex items-center gap-1 text-[11px] font-bold text-[#8C5217] shrink-0 pl-2">
                            <span>Open</span>
                            <CornerDownLeft className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <ArrowRight className="w-4 h-4 text-[#8C5217]/30 group-hover:text-[#8C5217] shrink-0 transition-colors" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Shortcut Bar */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-amber-900/10 bg-[#FAF6F0] text-[11px] font-semibold text-[#8C5217]">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-[#F5EAD9] border border-amber-900/15 rounded text-[10px] font-bold shadow-2xs">
                ↑
              </kbd>
              <kbd className="px-1.5 py-0.5 bg-[#F5EAD9] border border-amber-900/15 rounded text-[10px] font-bold shadow-2xs">
                ↓
              </kbd>
              <span className="ml-1">Navigate</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-[#F5EAD9] border border-amber-900/15 rounded text-[10px] font-bold shadow-2xs">
                ↵
              </kbd>
              <span className="ml-1">Select</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#D99A43]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FocusFlow Command</span>
          </div>
        </div>
      </div>
    </div>
  )
}
