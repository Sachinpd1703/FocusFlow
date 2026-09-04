"use client";

import Link from "next/link";
import { type ReactNode, Suspense, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { BookOpen, ChevronDown, ChevronRight, FolderKanban, Layers3, Sun, TimerReset } from "lucide-react";
import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries";

function SidebarLink({
  href,
  label,
  icon,
  active,
}: {
  href: string;
  label: string;
  icon: ReactNode;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
        active
          ? "bg-[#241C14] text-white shadow-md font-bold"
          : "text-[#574C40] hover:bg-[#F5EAD9]/60 hover:text-[#241C14]"
      }`}
    >
      <span className={`${active ? "text-white" : "text-[#8C5217]"}`}>{icon}</span>
      <span className="truncate">{label}</span>
    </Link>
  );
}

function TasksSidebarContent() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const currentSpaceId = searchParams.get("spaceId");
  const currentSubjectId = searchParams.get("subjectId");
  const globalFilter = searchParams.get("filter");

  const { data: workspace, isLoading } = useWorkspace();
  const [expandedSpaces, setExpandedSpaces] = useState<Record<string, boolean>>({});
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleSpace = (spaceId: string) => {
    setExpandedSpaces((previous) => ({
      ...previous,
      [spaceId]: !previous[spaceId],
    }));
  };

  return (
    <aside className="w-full shrink-0 border-b border-amber-900/10 bg-[#FAF6F0] p-3 sm:p-4 lg:w-80 lg:border-b-0 lg:border-r flex flex-col lg:h-full lg:overflow-y-auto">
      {/* Mobile Collapsible Banner Toggle */}
      <div className="lg:hidden mb-2">
        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          className="w-full flex items-center justify-between rounded-2xl border border-amber-900/10 bg-[#FFFDF9] px-4 py-3 text-sm font-extrabold text-[#241C14] shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <FolderKanban className="h-4 w-4 text-[#8C5217]" />
            <span>Spaces & Task Navigation</span>
          </div>
          <ChevronDown className={`h-4 w-4 text-[#8C5217] transition-transform ${isMobileOpen ? "rotate-180" : ""}`} />
        </button>
      </div>

      <div className={`rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/90 p-4 sm:p-5 shadow-xs flex-1 transition-all ${isMobileOpen ? "block" : "hidden lg:block"}`}>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-[#F5EAD9] p-2.5 text-[#8C5217] border border-amber-900/10">
            <FolderKanban className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#241C14]">Task Planner</h2>
            <p className="text-xs font-semibold text-[#8C5217]/70 mt-0.5">
              Organize your tasks & study goals
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8c7151]">
            Global views
          </p>
          <nav className="space-y-2">
            <SidebarLink
              href="/dashboard/tasks/global?filter=today"
              label="Today"
              icon={<Sun className="h-4 w-4" />}
              active={pathname.includes("/global") && globalFilter !== "all" && globalFilter !== "upcoming"}
            />
            <SidebarLink
              href="/dashboard/tasks/global?filter=upcoming"
              label="Upcoming"
              icon={<TimerReset className="h-4 w-4" />}
              active={pathname.includes("/global") && globalFilter === "upcoming"}
            />
            <SidebarLink
              href="/dashboard/tasks/global?filter=all"
              label="Everything"
              icon={<Layers3 className="h-4 w-4" />}
              active={pathname.includes("/global") && globalFilter === "all"}
            />
          </nav>
        </div>

        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8c7151]">
              My spaces
            </p>
            <span className="rounded-full bg-[#f5ecdf] px-2.5 py-1 text-[11px] font-semibold text-[#8c7151]">
              {workspace?.length ?? 0}
            </span>
          </div>

          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((key) => (
                <div key={key} className="h-11 animate-pulse rounded-2xl bg-[#f3e7d6]" />
              ))}
            </div>
          ) : (
            <nav className="space-y-2">
              {workspace?.map((space) => {
                const isActiveSpace = currentSpaceId === space.id && !currentSubjectId && !pathname.includes("/global");
                const isExpanded = expandedSpaces[space.id] ?? currentSpaceId === space.id;

                return (
                  <div key={space.id} className="rounded-[1.6rem] border border-[#efe4d4] bg-white/65 p-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSpace(space.id)}
                        className="rounded-full p-1.5 text-[#8c7151] transition hover:bg-[#f6ede1]"
                        aria-label={isExpanded ? "Collapse space" : "Expand space"}
                      >
                        {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      </button>

                      <Link
                        href={`/dashboard/tasks?spaceId=${space.id}`}
                        className={`flex min-w-0 flex-1 items-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
                          isActiveSpace
                            ? "bg-[#2f2418] text-white"
                            : "text-[#5d4630] hover:bg-[#f9f3ea]"
                        }`}
                      >
                        <FolderKanban className={`h-4 w-4 ${isActiveSpace ? "text-white" : "text-[#9f7f56]"}`} />
                        <span className="truncate">{space.name}</span>
                      </Link>
                    </div>

                    {isExpanded ? (
                      <div className="mt-2 space-y-1 pl-10">
                        {space.subjects.length > 0 ? (
                          space.subjects.map((subject) => {
                            const isActiveSubject =
                              currentSpaceId === space.id &&
                              currentSubjectId === subject.id &&
                              !pathname.includes("/global");

                            return (
                              <Link
                                key={subject.id}
                                href={`/dashboard/tasks?spaceId=${space.id}&subjectId=${subject.id}`}
                                className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
                                  isActiveSubject
                                    ? "bg-[#eff8f5] font-medium text-[#2f6b5f]"
                                    : "text-[#7f6447] hover:bg-[#faf3e8]"
                                }`}
                              >
                                <BookOpen className="h-3.5 w-3.5" />
                                <span className="truncate">{subject.name}</span>
                              </Link>
                            );
                          })
                        ) : (
                          <div className="rounded-xl bg-[#faf3e8] px-3 py-2 text-sm text-[#8c7151]">
                            No subjects yet
                          </div>
                        )}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>
          )}
        </div>
      </div>
    </aside>
  );
}

export default function TasksSidebar() {
  return (
    <Suspense fallback={<div className="h-56 animate-pulse rounded-[2rem] bg-[#f4eadb]" />}>
      <TasksSidebarContent />
    </Suspense>
  );
}
