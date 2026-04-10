// src/app/api/notes/[noteId]/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/prisma";
import { getUser } from "@/lib/auth/getUser";
import { createDriveClient } from "@/services/drive";
import { deleteFile } from "@/services/drive/deleteFile";

export async function DELETE(
  req: NextRequest,
  // 1️ - Type ko Promise me wrap kiya
  { params }: { params: Promise<{ noteId: string }> } 
) {
  try {
    const prisma = getPrismaClient();
    const user = await getUser();

    if (!user || !user.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2️ - Params ko await karke destructure kiya
    const { noteId } = await params;

    // 1️ - Database me check karo ki Note exist karta hai aur isi user ka hai
    const note = await prisma.note.findUnique({
      where: { id: noteId },
    });

    if (!note || note.userId !== user.id) {
      return NextResponse.json(
        { error: "Note not found or you don't have permission to delete it" },
        { status: 404 }
      );
    }

    // 2️ - Agar Note ke paas Drive File ID hai, toh Google Drive se physically delete karo
    if (note.driveFileId) {
      const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);
      await deleteFile(drive, note.driveFileId);
    }

    // 3️ - Aakhiri me, Database se Note ko hamesha ke liye hata do
    await prisma.note.delete({
      where: { id: noteId },
    });

    return NextResponse.json(
      { success: true, message: "Note deleted permanently from Drive and Database" }, 
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete Note API Error:", error);
    return NextResponse.json(
      { error: "Failed to delete note" },
      { status: 500 }
    );
  }
}