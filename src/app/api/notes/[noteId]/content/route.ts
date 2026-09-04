// src/app/api/notes/[noteId]/content/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/prisma";
import { getUser } from "@/lib/auth/getUser"; // Apne auth helper ka path match kar lena

import { createDriveClient, getFile, updateFile } from "@/services/drive";

import { DEFAULT_NOTE_CONTENT } from "@/constants/defaultNoteContent";

export async function GET(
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

    // 1. DB se Note ka Metadata uthao
    const note = await prisma.note.findFirst({
      where: {
        id: noteId,
        userId: user.id,
      },
    });

    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    let content = {
      ...DEFAULT_NOTE_CONTENT,
      title: note.title || "",
    };

    // 2. Try Drive Client Setup if user has accessToken
    if (user.accessToken && !note.driveFileId.startsWith("local-note-")) {
      try {
        const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);
        const driveContent = await getFile(drive, note.driveFileId);
        if (driveContent) {
          content = {
            ...DEFAULT_NOTE_CONTENT,
            ...driveContent,
            title: driveContent.title ?? note.title ?? "",
          };
        }
      } catch (driveErr) {
        console.warn("Google Drive fetch content fallback:", driveErr);
      }
    }

    return NextResponse.json({ success: true, content }, { status: 200 });

  } catch (error) {
    console.error("Fetch Note Content Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch note content" },
      { status: 500 }
    );
  }
}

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

    if (!body || !body.blocks) {
      return NextResponse.json(
        { error: "Invalid payload: Blocks are required" },
        { status: 400 }
      );
    }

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

    // 2. Try Drive Client Setup if user has accessToken
    if (user.accessToken && !note.driveFileId.startsWith("local-note-")) {
      try {
        const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);
        await updateFile(drive, note.driveFileId, body);
      } catch (driveErr) {
        console.warn("Google Drive update file fallback:", driveErr);
      }
    }

    // 3. Update title and updatedAt in DB Metadata
    await prisma.note.update({
      where: { id: note.id },
      data: {
        title: body.title || note.title,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, message: "Saved successfully" }, { status: 200 });

  } catch (error) {
    console.error("Autosave API Error:", error);
    return NextResponse.json(
      { error: "Failed to autosave note" },
      { status: 500 }
    );
  }
}
