// src/features/workspace/components/WorkspaceManager.tsx
"use client";

import { useWorkspace } from "../../notes/workspace/queries/workspaceQueries";
import { useState } from "react";
import { CreateSubjectModal, CreateChapterModal } from "./WorkspaceModals";
import { FolderKanban, Plus, BookOpen, Layers, Sparkles } from "lucide-react";

export default function WorkspaceManager() {
  const { data: workspace, isLoading, isError } = useWorkspace();

  // Modal States
  const [activeModal, setActiveModal] = useState<{
    type: "subject" | "chapter" | null;
    parentId: string;
  }>({ type: null, parentId: "" });

  const closeModal = () => setActiveModal({ type: null, parentId: "" });

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        {[1, 2].map((key) => (
          <div key={key} className="h-64 animate-pulse rounded-3xl bg-[#F5EAD9]/40 border border-amber-900/10" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-3xl border border-amber-900/15 bg-[#FDF4EE] p-6 text-[#B85B28] font-bold text-center">
        Failed to load workspace modules.
      </div>
    );
  }

  if (!workspace || workspace.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-amber-900/20 bg-[#F5EAD9]/30 p-8 text-center text-sm font-semibold text-[#8C5217]">
        No spaces found. Please initialize your workspace drive.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {workspace.map((space) => (
        <div key={space.id} className="space-y-6 bg-[#FFFDF9]/60 border border-amber-900/10 rounded-3xl p-6 sm:p-8 shadow-xs">
          {/* Space Header */}
          <div className="flex items-center justify-between border-b border-amber-900/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#F5EAD9] border border-amber-900/10 flex items-center justify-center text-[#8C5217]">
                <FolderKanban className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#241C14]">
                  {space.name} Space
                </h2>
                <p className="text-xs font-semibold text-[#8C5217]/70 mt-0.5">
                  {space.subjects.length} {space.subjects.length === 1 ? "subject" : "subjects"} active
                </p>
              </div>
            </div>

            <button 
              onClick={() => setActiveModal({ type: "subject", parentId: space.id })}
              className="inline-flex items-center gap-2 text-xs sm:text-sm bg-gradient-to-r from-[#9E6524] to-[#754415] hover:from-[#8B561D] hover:to-[#64380E] text-white font-bold px-4 py-2.5 rounded-xl shadow-md shadow-amber-900/15 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              <span>Add Subject</span>
            </button>
          </div>

          {/* Subjects Grid */}
          {space.subjects.length === 0 ? (
            <div className="text-sm font-semibold text-[#8C5217]/70 italic bg-[#FFFDF9] p-8 rounded-2xl border border-dashed border-amber-900/20 text-center">
              No subjects added to {space.name} yet. Click <span className="font-extrabold text-[#241C14] not-italic">&quot;Add Subject&quot;</span> to start!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {space.subjects.map((subject) => (
                <div 
                  key={subject.id} 
                  className="bg-[#FFFDF9] border border-amber-900/10 rounded-2xl p-5 shadow-xs hover:shadow-md hover:border-amber-900/25 transition-all flex flex-col"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-[#F5EAD9]/80 flex items-center justify-center text-[#8C5217] shrink-0 border border-amber-900/10">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <h3 className="font-extrabold text-base text-[#241C14] truncate">{subject.name}</h3>
                    </div>
                    <button 
                      onClick={() => setActiveModal({ type: "chapter", parentId: subject.id })}
                      className="w-8 h-8 rounded-xl bg-[#F5EAD9]/80 text-[#8C5217] hover:bg-[#241C14] hover:text-white transition-all flex items-center justify-center font-bold shrink-0 border border-amber-900/10" 
                      title="Add Chapter"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Chapters List */}
                  <div className="flex-1 bg-[#F5EAD9]/40 rounded-xl p-3 border border-amber-900/10 space-y-2">
                    {subject.chapters.length === 0 ? (
                      <p className="text-xs text-[#8C5217]/60 italic text-center py-2 font-medium">No chapters added yet.</p>
                    ) : (
                      subject.chapters.map((chapter) => (
                        <div key={chapter.id} className="text-xs font-bold text-[#241C14] bg-[#FFFDF9] px-3 py-2 rounded-lg border border-amber-900/10 shadow-2xs flex items-center gap-2 truncate">
                          <Layers className="w-3.5 h-3.5 text-[#8C5217] shrink-0" />
                          <span className="truncate">{chapter.name}</span>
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

      {/* Render Modals */}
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
