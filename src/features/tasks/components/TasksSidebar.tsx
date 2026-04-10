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
      className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
        active
          ? "bg-[#2f2418] text-white shadow-lg shadow-[#2f2418]/10"
          : "text-[#5d4630] hover:bg-white/70"
      }`}
    >
      <span className={`${active ? "text-white" : "text-[#9f7f56]"}`}>{icon}</span>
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

  const toggleSpace = (spaceId: string) => {
    setExpandedSpaces((previous) => ({
      ...previous,
      [spaceId]: !previous[spaceId],
    }));
  };

  return (
    <aside className="w-full shrink-0 border-b border-white/60 bg-[linear-gradient(180deg,#fffaf2_0%,#fff6eb_100%)] p-4 lg:w-80 lg:border-b-0 lg:border-r">
      <div className="rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-[0_18px_40px_-34px_rgba(47,36,24,0.75)]">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-[#f4ead7] p-3 text-[#9f7f56]">
            <span className="block h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#2f2418]">Task Planner</h2>
            <p className="mt-1 text-sm leading-6 text-[#7f6447]">
              Capture fast, plan calmly, and stay close to the work that matters.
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
