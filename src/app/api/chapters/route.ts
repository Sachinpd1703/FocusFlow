// src/app/api/chapters/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/prisma";
import { getUser } from "@/lib/auth/getUser";
import { createDriveClient, createFolder } from "@/services/drive";

export async function POST(req: NextRequest) {
  try {
    const prisma = getPrismaClient();
    const user = await getUser();

    if (!user || !user.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const { name, subjectId } = body;

    if (!name || !subjectId) {
      return NextResponse.json(
        { error: "Chapter name and subjectId are required" },
        { status: 400 }
      );
    }

    // 1️ - Find the Parent Subject to get its ID
    const parentSubject = await prisma.subject.findUnique({
      where: { id: subjectId },
    });

    if (!parentSubject || parentSubject.userId !== user.id) {
      return NextResponse.json({ error: "Invalid Subject ID" }, { status: 404 });
    }

    // Subject ka corresponding Google Drive folder id nikalo
    const subjectDriveFolder = await prisma.driveFolder.findFirst({
      where: { subjectId: parentSubject.id, userId: user.id },
    });

    if (!subjectDriveFolder) {
      return NextResponse.json(
        { error: "Drive folder for this subject is missing. Please re-sync." },
        { status: 500 }
      );
    }

    // 2️ - Create Folder in Google Drive (Inside the Subject Folder)
    const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);
    const googleFolderId = await createFolder(drive, name, subjectDriveFolder.googleFolderId);

    if (!googleFolderId) {
      throw new Error("Failed to create folder in Google Drive");
    }

    // 3️ - Save Chapter in Database
    const newChapter = await prisma.chapter.create({
      data: {
        name,
        subjectId: parentSubject.id,
        userId: user.id,
      },
    });

    // 4️ - Cache the new Google Drive Folder ID in DB
    await prisma.driveFolder.create({
      data: {
        name: name, // Folder ka naam DB me save kar rahe hain
        googleFolderId,
        userId: user.id,
        type: "CHAPTER",
        spaceId: parentSubject.spaceId, // Link to Space
        subjectId: parentSubject.id,    // Link to Subject
        chapterId: newChapter.id,       // Link to Chapter
      },
    });

    return NextResponse.json({ success: true, chapter: newChapter }, { status: 201 });
  } catch (error) {
    console.error("Create Chapter API Error:", error);
    return NextResponse.json(
      { error: "Failed to create chapter" },
      { status: 500 }
    );
  }
}