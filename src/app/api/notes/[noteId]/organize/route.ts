// src/app/api/notes/[noteId]/organize/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/prisma";
import { getUser } from "@/lib/auth/getUser"; // Apne auth helper ka path match kar lena

import { createDriveClient, moveFile } from "@/services/drive";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ noteId: string }> }
) {
  try {
    const prisma = getPrismaClient();
    const user = await getUser();

    if (!user || !user.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { noteId } = await params;
    const body = await req.json().catch(() => null);

    if (!body || (!body.spaceId && !body.chapterId)) {
      return NextResponse.json(
        { error: "Target location (spaceId or chapterId) is required" },
        { status: 400 }
      );
    }

    const { spaceId, subjectId, chapterId, targetDriveFolderId } = body;

    // 1️ - Verify Ownership
    const note = await prisma.note.findFirst({
      where: {
        id: noteId,
        userId: user.id,
      },
    });

    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    // 2️ - Resolve Target Google Drive Folder ID
    // Production me ya toh frontend seedha targetDriveFolderId bhejta hai, 
    // ya hum DB se chapterId/spaceId ke through nikalte hain.
    let targetFolderGoogleId = targetDriveFolderId;

    if (!targetFolderGoogleId) {
      const folderRecord = await prisma.driveFolder.findFirst({
        where: {
          userId: user.id,
          OR: [
            { chapterId: chapterId || undefined },
            { spaceId: spaceId || undefined },
          ],
        },
        orderBy: { type: 'desc' } // chapter ko priority dega
      });

      if (!folderRecord) {
        return NextResponse.json(
          { error: "Target Drive folder not found in database" },
          { status: 404 }
        );
      }
      targetFolderGoogleId = folderRecord.googleFolderId;
    }

    // 3️ - Setup Drive Client
    const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);

    // 4️ - Move File in Google Drive (Atomic Update)
    await moveFile(
      drive,
      note.driveFileId,
      note.driveFolderId, // Old parent (Usually 'Recent')
      targetFolderGoogleId // New parent
    );

    // 5️ - Update DB Metadata
    const updatedNote = await prisma.note.update({
      where: { id: note.id },
      data: {
        spaceId: spaceId || null,
        subjectId: subjectId || null,
        chapterId: chapterId || null,
        driveFolderId: targetFolderGoogleId,
        status: "ORGANIZED",
      },
    });

    return NextResponse.json({ success: true, note: updatedNote }, { status: 200 });

  } catch (error) {
    console.error("Organize Note API Error:", error);
    return NextResponse.json(
      { error: "Failed to organize note" },
      { status: 500 }
    );
  }
}