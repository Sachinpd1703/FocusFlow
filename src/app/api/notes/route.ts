// src/app/api/notes/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/prisma";
import { getUser } from "@/lib/auth/getUser"; 

import { createDriveClient, createFile } from "@/services/drive";
import { createNoteSchema } from "@/validators/noteValidator";
import { DEFAULT_NOTE_CONTENT } from "@/constants/defaultNoteContent";

export async function GET(req: NextRequest) {
  try {
    const prisma = getPrismaClient();
    const user = await getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // URL se search parameters nikalo
    const { searchParams } = new URL(req.url);
    const subjectId = searchParams.get("subjectId");

    const whereClause = {
      userId: user.id,
      ...(subjectId ? { subjectId } : {}), // Agar subjectId hai, toh object me add kar do
    };

    const notes = await prisma.note.findMany({
      where: whereClause,
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json({ success: true, notes }, { status: 200 });
  } catch (error) {
    console.error("Fetch Notes API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch notes" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const prisma = getPrismaClient();
    const user = await getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Validate Request Body
    const body = await req.json().catch(() => ({}));
    const parsed = createNoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const { title } = parsed.data;

    let driveFileId = `local-note-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    let googleFolderId = "local-recent";

    // 2. Try to get 'Recent' Folder from DB if user has accessToken
    if (user.accessToken) {
      try {
        const recentFolder = await prisma.driveFolder.findFirst({
          where: {
            userId: user.id,
            type: "RECENT",
          },
        });

        if (recentFolder) {
          googleFolderId = recentFolder.googleFolderId;
          const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);
          const fileName = `note-${Date.now()}.json`;
          const createdDriveId = await createFile(
            drive,
            recentFolder.googleFolderId,
            fileName,
            {
              ...DEFAULT_NOTE_CONTENT,
              title: title ?? "",
            }
          );
          if (createdDriveId) {
            driveFileId = createdDriveId;
          }
        }
      } catch (driveErr) {
        console.warn("Google Drive note creation fallback to local DB:", driveErr);
      }
    }

    // 3. Create DB Record
    const note = await prisma.note.create({
      data: {
        userId: user.id,
        title: title ?? null,
        status: "DRAFT",
        driveFileId,
        driveFolderId: googleFolderId,
        position: 0,
      },
    });

    // 4. Return Created Note
    return NextResponse.json({ success: true, note }, { status: 201 });

  } catch (error) {
    console.error("Create Note API Error:", error);
    return NextResponse.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}
