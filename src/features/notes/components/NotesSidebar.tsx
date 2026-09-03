// src/features/notes/components/NotesSidebar.tsx
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import NewNoteButton from "./NewNoteButton";
import { useWorkspace } from "../workspace/queries/workspaceQueries";
import { useState, Suspense } from "react";

function NotesSidebarContent() {
  const searchParams = useSearchParams();
  const currentView = searchParams.get("view");
  const currentSubjectId = searchParams.get("subjectId");
  
  const { data: workspace, isLoading } = useWorkspace();

  const [expandedSpaces, setExpandedSpaces] = useState<Record<string, boolean>>({});

  const toggleSpace = (spaceId: string) => {
    setExpandedSpaces(prev => ({ ...prev, [spaceId]: !prev[spaceId] }));
  };

  return (
    <aside className="w-full border-b border-amber-900/10 p-4 bg-[#FFFDF9] lg:w-72 lg:border-b-0 lg:border-r lg:h-full flex flex-col gap-5 overflow-y-auto shrink-0">
      {/* Create Note Button */}
      <div>
        <NewNoteButton />
      </div>

      {/* Quick Views */}
      <div>
        <div className="font-extrabold text-[#8C5217]/80 text-xs uppercase tracking-wider mb-2">
          Quick Views
        </div>
        <nav className="flex flex-col gap-1">
          <Link 
            href="/dashboard/notes?view=drafts" 
            className={`px-3 py-2 rounded-xl transition-all text-sm font-bold flex items-center justify-between ${
              currentView === "drafts" || (!currentView && !currentSubjectId)
                ? "bg-[#241C14] text-white shadow-md" 
                : "text-[#574C40] hover:bg-[#F5EAD9]/60 hover:text-[#241C14]"
            }`}
          >
            <span>Drafts</span>
          </Link>
        </nav>
      </div>

      {/* Dynamic Workspace */}
      <div className="flex-1">
        <div className="font-extrabold text-[#8C5217]/80 text-xs uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>My Spaces</span>
        </div>
        
        {isLoading ? (
          <div className="text-sm text-[#8C5217]/60 animate-pulse px-2">Loading folders...</div>
        ) : (
          <nav className="flex flex-col gap-1">
            {workspace?.map((space) => (
              <div key={space.id} className="mb-2">
                <button 
                  onClick={() => toggleSpace(space.id)}
                  className="w-full flex items-center justify-between text-[#241C14] px-2.5 py-1.5 rounded-xl hover:bg-[#F5EAD9]/60 transition-colors text-sm font-bold"
                >
                  <span className="flex items-center gap-2">
                    {space.name}
                  </span>
                </button>

                {expandedSpaces[space.id] && (
                  <div className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-amber-900/10 pl-2.5">
                    {space.subjects.length === 0 ? (
                      <span className="text-xs text-[#8C5217]/60 italic px-2">No subjects yet</span>
                    ) : (
                      space.subjects.map((subject) => (
                        <Link 
                          key={subject.id}
                          href={`/dashboard/notes?subjectId=${subject.id}`} 
                          className={`text-sm px-2.5 py-1.5 rounded-xl transition-all block truncate font-semibold ${
                            currentSubjectId === subject.id
                              ? "bg-[#241C14] text-white font-bold shadow-md"
                              : "text-[#574C40] hover:bg-[#F5EAD9]/50 hover:text-[#241C14]"
                          }`}
                        >
                          {subject.name}
                        </Link>
                      ))
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>
        )}
      </div>
    </aside>
  );
}

export default function NotesSidebar() {
  return (
    <Suspense fallback={<div className="w-64 border-r border-amber-900/10 h-full p-4 bg-[#FFFDF9] animate-pulse">Loading sidebar...</div>}>
      <NotesSidebarContent />
    </Suspense>
  );
}
