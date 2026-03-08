// src/features/notes/components/NotesSidebar.tsx
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import NewNoteButton from "./NewNoteButton";
import { useWorkspace } from "../workspace/queries/workspaceQueries";
import { useState } from "react";

export default function NotesSidebar() {
  const searchParams = useSearchParams();
  const currentView = searchParams.get("view");
  const currentSubjectId = searchParams.get("subjectId");
  
  const { data: workspace, isLoading } = useWorkspace();

  // Simple state to toggle Space dropdowns
  const [expandedSpaces, setExpandedSpaces] = useState<Record<string, boolean>>({
    // By default, let's keep the first space open if we want, or all closed.
  });

  const toggleSpace = (spaceId: string) => {
    setExpandedSpaces(prev => ({ ...prev, [spaceId]: !prev[spaceId] }));
  };

  return (
    <aside className="w-64 border-r border-gray-200 h-full p-4 flex flex-col gap-6 bg-gray-50/50 overflow-y-auto">
      
      {/* Create Note Button */}
      <div>
        <NewNoteButton />
      </div>

      {/* Quick Views */}
      <div>
        <div className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-2">
          Quick Views
        </div>
        <nav className="flex flex-col gap-1">
          <Link 
            href="/dashboard/notes?view=drafts" 
            className={`px-3 py-2 rounded-md transition-colors text-sm font-medium flex items-center justify-between ${
              currentView === "drafts" || !currentView && !currentSubjectId
                ? "bg-white shadow-sm border border-gray-200 text-gray-900" 
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span>📝 Drafts</span>
          </Link>
        </nav>
      </div>

      {/* Dynamic Workspace (Spaces & Subjects) */}
      <div className="flex-1">
        <div className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>My Spaces</span>
        </div>
        
        {isLoading ? (
          <div className="text-sm text-gray-400 animate-pulse px-2">Loading folders...</div>
        ) : (
          <nav className="flex flex-col gap-1">
            {workspace?.map((space) => (
              <div key={space.id} className="mb-2">
                {/* Space Header (Click to expand/collapse) */}
                <button 
                  onClick={() => toggleSpace(space.id)}
                  className="w-full flex items-center justify-between text-gray-800 px-2 py-1.5 rounded-md hover:bg-gray-200 transition-colors text-sm font-semibold"
                >
                  <span className="flex items-center gap-2">
                    {expandedSpaces[space.id] ? "📂" : "📁"} {space.name}
                  </span>
                </button>

                {/* Subjects under this Space */}
                {expandedSpaces[space.id] && (
                  <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-gray-100 pl-2">
                    {space.subjects.length === 0 ? (
                      <span className="text-xs text-gray-400 italic px-2">No subjects yet</span>
                    ) : (
                      space.subjects.map((subject) => (
                        <Link 
                          key={subject.id}
                          href={`/dashboard/notes?subjectId=${subject.id}`} 
                          className={`text-sm px-2 py-1.5 rounded-md transition-colors block truncate ${
                            currentSubjectId === subject.id
                              ? "bg-blue-50 text-blue-700 font-medium"
                              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                          }`}
                        >
                          📘 {subject.name}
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