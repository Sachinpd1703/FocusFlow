"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useWorkspace } from "@/features/notes/workspace/queries/workspaceQueries";
import { useState, Suspense } from "react";

import { usePathname } from "next/navigation";

function TasksSidebarContent() {
  const searchParams = useSearchParams();
  const currentSpaceId = searchParams.get("spaceId");
  const currentSubjectId = searchParams.get("subjectId");
  const pathname = usePathname();
  const globalFilter = searchParams.get("filter");
  
  const { data: workspace, isLoading } = useWorkspace();
  const [expandedSpaces, setExpandedSpaces] = useState<Record<string, boolean>>({});

  const toggleSpace = (spaceId: string) => {
    setExpandedSpaces(prev => ({ ...prev, [spaceId]: !prev[spaceId] }));
  };

  return (
    <aside className="w-64 border-r border-gray-200 h-full p-4 flex flex-col gap-6 bg-gray-50/50 overflow-y-auto shrink-0">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-gray-800">Tasks</h2>
        <p className="text-xs text-gray-500 mt-1">Manage your academic to-dos</p>
      </div>

      {/* Global Views */}
      <div className="flex-1 shrink-0">
        <div className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-3 flex items-center justify-between">
          <span>Global Views</span>
        </div>
        <nav className="flex flex-col gap-2">
           <Link
              href="/dashboard/tasks/global?filter=today"
              className={`flex-1 text-left px-2 py-1.5 rounded-md transition-colors text-sm font-semibold truncate ${
                pathname.includes("global") && globalFilter !== "all"
                  ? "bg-indigo-50 text-indigo-700" 
                  : "text-gray-800 hover:bg-gray-200"
              }`}
            >
              ☀️ My Day
            </Link>
            <Link
              href="/dashboard/tasks/global?filter=all"
              className={`flex-1 text-left px-2 py-1.5 rounded-md transition-colors text-sm font-semibold truncate ${
                pathname.includes("global") && globalFilter === "all"
                  ? "bg-indigo-50 text-indigo-700" 
                  : "text-gray-800 hover:bg-gray-200"
              }`}
            >
              📋 All Tasks
            </Link>
        </nav>
      </div>

      {/* Dynamic Workspace */}
      <div className="flex-[2]">
        <div className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-3 flex items-center justify-between">
          <span>My Spaces</span>
        </div>
        
        {isLoading ? (
          <div className="text-sm text-gray-400 animate-pulse px-2">Loading spaces...</div>
        ) : (
          <nav className="flex flex-col gap-2">
            {workspace?.map((space) => {
              const isActiveSpace = currentSpaceId === space.id && !currentSubjectId;

              return (
                <div key={space.id} className="mb-2">
                  <div className="flex items-center gap-1 group">
                    <button 
                      onClick={() => toggleSpace(space.id)}
                      className="p-1 text-gray-400 hover:text-gray-600 rounded"
                    >
                      {expandedSpaces[space.id] ? "▼" : "▶"}
                    </button>
                    <Link
                      href={`/dashboard/tasks?spaceId=${space.id}`}
                      className={`flex-1 text-left px-2 py-1.5 rounded-md transition-colors text-sm font-semibold truncate ${
                        isActiveSpace 
                          ? "bg-indigo-50 text-indigo-700" 
                          : "text-gray-800 hover:bg-gray-200"
                      }`}
                    >
                      {space.name}
                    </Link>
                  </div>

                  {expandedSpaces[space.id] && (
                    <div className="ml-6 mt-1 flex flex-col gap-1 border-l-2 border-gray-100 pl-2">
                      {space.subjects.length === 0 ? (
                        <span className="text-xs text-gray-400 italic px-2">No subjects yet</span>
                      ) : (
                        space.subjects.map((subject) => {
                          const isActiveSubject = currentSubjectId === subject.id;
                          return (
                            <Link 
                              key={subject.id}
                              href={`/dashboard/tasks?spaceId=${space.id}&subjectId=${subject.id}`} 
                              className={`text-sm px-2 py-1.5 rounded-md transition-colors block truncate ${
                                isActiveSubject
                                  ? "bg-indigo-50 text-indigo-700 font-medium"
                                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                              }`}
                            >
                              📘 {subject.name}
                            </Link>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            
            {!isLoading && workspace?.length === 0 && (
              <div className="text-sm text-gray-500 px-2 italic">
                No spaces found. Create one in Workspace.
              </div>
            )}
          </nav>
        )}
      </div>
    </aside>
  );
}

export default function TasksSidebar() {
  return (
    <Suspense fallback={<div className="w-64 border-r border-gray-200 h-full p-4 bg-gray-50/50 animate-pulse shrink-0">Loading sidebar...</div>}>
      <TasksSidebarContent />
    </Suspense>
  );
}
