// src/features/workspace/components/WorkspaceManager.tsx
"use client";

import { useWorkspace } from "../../notes/workspace/queries/workspaceQueries";

import { useState } from "react";
import { CreateSubjectModal, CreateChapterModal } from "./WorkspaceModals";

export default function WorkspaceManager() {
  const { data: workspace, isLoading, isError } = useWorkspace();

  // Modal States
  const [activeModal, setActiveModal] = useState<{
    type: "subject" | "chapter" | null;
    parentId: string;
  }>({ type: null, parentId: "" });

  const closeModal = () => setActiveModal({ type: null, parentId: "" });

  if (isLoading) {
    return <div className="animate-pulse text-gray-500">Loading your workspace...</div>;
  }

  if (isError) {
    return <div className="text-red-500">Failed to load workspace.</div>;
  }

  if (!workspace || workspace.length === 0) {
    return <div className="text-gray-500">No spaces found. Please initialize your drive.</div>;
  }

  return (
    <div className="flex flex-col gap-10">
      {workspace.map((space) => (
        <div key={space.id} className="space-y-4">
          {/* Space Header */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-2">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              {space.type === "ACADEMIC" ? "📚" : space.type === "PROJECT" ? "🚀" : "👤"} {space.name} Space
            </h2>
            <button 
              onClick={() => setActiveModal({ type: "subject", parentId: space.id })}
              className="text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-md font-medium transition-colors"
            >
              + Add Subject
            </button>
          </div>

          {/* Subjects Grid */}
          {space.subjects.length === 0 ? (
            <div className="text-sm text-gray-500 italic bg-white p-6 rounded-xl border border-dashed border-gray-300 text-center">
              No subjects here yet. Click `&#34;`+ Add Subject`&#34;` to get started!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {space.subjects.map((subject) => (
                <div 
                  key={subject.id} 
                  className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-lg text-gray-900 truncate">📘 {subject.name}</h3>
                    <button 
                      onClick={() => setActiveModal({ type: "chapter", parentId: subject.id })}
                      className="text-gray-400 hover:text-blue-600 transition-colors bg-gray-50 hover:bg-blue-50 rounded-full p-1" 
                      title="Add Chapter"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>

                  {/* Chapters List */}
                  <div className="flex-1 bg-gray-50 rounded-lg p-3 border border-gray-100 space-y-2">
                    {subject.chapters.length === 0 ? (
                      <p className="text-xs text-gray-400 italic text-center py-2">No chapters added.</p>
                    ) : (
                      subject.chapters.map((chapter) => (
                        <div key={chapter.id} className="text-sm text-gray-700 bg-white px-2 py-1.5 rounded border border-gray-200 shadow-sm truncate">
                          📄 {chapter.name}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Render Modals at the bottom of the component */}
      <CreateSubjectModal 
        isOpen={activeModal.type === "subject"} 
        onClose={closeModal} 
        spaceId={activeModal.type === "subject" ? activeModal.parentId : ""} 
      />
      
      <CreateChapterModal 
        isOpen={activeModal.type === "chapter"} 
        onClose={closeModal} 
        subjectId={activeModal.type === "chapter" ? activeModal.parentId : ""} 
      />
    </div>
  );
}