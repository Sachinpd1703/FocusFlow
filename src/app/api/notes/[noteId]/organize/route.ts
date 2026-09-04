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

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { noteId } = await params;
    const body = await req.json().catch(() => null);

    if (!body || (!body.spaceId && !body.subjectId && !body.chapterId)) {
      return NextResponse.json(
        { error: "Target location (spaceId, subjectId or chapterId) is required" },
        { status: 400 }
      );
    }

    const { spaceId, subjectId, chapterId, targetDriveFolderId } = body;

    // 1. Verify Ownership
    const note = await prisma.note.findFirst({
      where: {
        id: noteId,
        userId: user.id,
      },
    });

    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    let targetFolderGoogleId = targetDriveFolderId || note.driveFolderId || "local-organized";

    // 2. Try to move file in Google Drive if user has accessToken and note is in Drive
    if (user.accessToken && !note.driveFileId.startsWith("local-note-")) {
      try {
        const folderRecord = await prisma.driveFolder.findFirst({
          where: {
            userId: user.id,
            OR: [
              { chapterId: chapterId || undefined },
              { spaceId: spaceId || undefined },
            ],
          },
          orderBy: { type: "desc" },
        });

        if (folderRecord) {
          targetFolderGoogleId = folderRecord.googleFolderId;
          const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);
          await moveFile(drive, note.driveFileId, note.driveFolderId, targetFolderGoogleId);
        }
      } catch (driveErr) {
        console.warn("Google Drive move note fallback:", driveErr);
      }
    }

    // 3. Update DB Metadata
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
