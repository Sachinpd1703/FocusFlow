// src/app/dashboard/notes/[noteId]/page.tsx

import Editor from "@/features/notes/editor/Editor";

export default async function NoteEditorPage({
  params,
}: {
  params: Promise<{ noteId: string }>;
}) {
  const { noteId } = await params;

  return (
    <div className="flex-1 h-full bg-white overflow-y-auto">
      <Editor noteId={noteId} />
    </div>
  );
}