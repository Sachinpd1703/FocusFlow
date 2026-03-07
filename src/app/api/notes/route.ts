// src/app/api/notes/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/prisma";
import { getUser } from "@/lib/auth/getUser"; // Apna correct auth helper import use karna

import { createDriveClient, createFile } from "@/services/drive";
import { createNoteSchema } from "@/validators/noteValidator";
import { DEFAULT_NOTE_CONTENT } from "@/constants/defaultNoteContent";

export async function POST(req: NextRequest) {
  try {
    const prisma = getPrismaClient();
    const user = await getUser();

    if (!user || !user.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1️⃣ Validate Request Body
    const body = await req.json().catch(() => ({}));
    const parsed = createNoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const { title } = parsed.data;

    // 2️⃣ Get 'Recent' Folder from DB
    const recentFolder = await prisma.driveFolder.findFirst({
      where: {
        userId: user.id,
        type: "RECENT",
      },
    });

    if (!recentFolder) {
      return NextResponse.json(
        { error: "Recent folder not initialized. Please login again." },
        { status: 500 }
      );
    }

    // 3️⃣ Create Drive Client
    const drive = createDriveClient(user.accessToken);

    // 4️⃣ Create Note File in Google Drive
    const fileName = `note-${Date.now()}.json`;
    const driveFileId = await createFile(
      drive,
      recentFolder.googleFolderId,
      fileName,
      {
        ...DEFAULT_NOTE_CONTENT,
        title: title ?? "",
      }
    );

    if (!driveFileId) {
       throw new Error("Failed to get Drive File ID");
    }

    // 5️⃣ Create DB Record
    const note = await prisma.note.create({
      data: {
        userId: user.id,
        title: title ?? null,
        status: "DRAFT",
        driveFileId,
        driveFolderId: recentFolder.googleFolderId,
        position: 0,
      },
    });

    // 6️⃣ Return Created Note
    return NextResponse.json({ success: true, note }, { status: 201 });

  } catch (error) {
    console.error("Create Note API Error:", error);
    return NextResponse.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}