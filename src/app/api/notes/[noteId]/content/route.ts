// src/app/api/notes/[noteId]/content/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/prisma";
import { getUser } from "@/lib/auth/getUser"; // Apne auth helper ka path match kar lena

import { createDriveClient, getFile, updateFile } from "@/services/drive";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ noteId: string }> }
) {
  try {
    const prisma = getPrismaClient();
    const user = await getUser();

    if (!user || !user.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Await params as required in newer Next.js versions
    const { noteId } = await params;

    // 1️ - DB se Note ka Metadata uthao
    const note = await prisma.note.findFirst({
      where: {
        id: noteId,
        userId: user.id, // Ensure user owns this note
      },
    });

    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    // 2️ - Drive Client Setup
    const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);

    // 3️ - Google Drive se Content Fetch karo
    const content = await getFile(drive, note.driveFileId);

    if (!content) {
       throw new Error("File content is empty or unreadable");
    }

    // 4️ - Return Content to Editor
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

    if (!user || !user.accessToken) {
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

    // 1️ - Verify Ownership & Get Drive File ID
    const note = await prisma.note.findFirst({
      where: {
        id: noteId,
        userId: user.id,
      },
    });

    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    // 2️ - Setup Drive Client
    const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);

    // 3️ - Overwrite File in Google Drive
    await updateFile(drive, note.driveFileId, body);

    // 4️ - Update `updatedAt` in DB Metadata
    await prisma.note.update({
      where: { id: note.id },
      data: {
        title: body.title || note.title, // Agar title change hua hai toh DB me bhi update karo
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