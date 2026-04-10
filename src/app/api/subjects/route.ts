// src/app/api/subjects/route.ts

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
    const { name, spaceId } = body;

    if (!name || !spaceId) {
      return NextResponse.json(
        { error: "Subject name and spaceId are required" },
        { status: 400 }
      );
    }

    // 1️ - Find the Parent Space to get its Google Drive Folder ID
    const parentSpace = await prisma.space.findUnique({
      where: { id: spaceId },
    });

    if (!parentSpace || parentSpace.userId !== user.id) {
      return NextResponse.json({ error: "Invalid Space ID" }, { status: 404 });
    }

    // Space ka corresponding Google Drive folder id nikalo
    const spaceDriveFolder = await prisma.driveFolder.findFirst({
      where: { spaceId: parentSpace.id, userId: user.id },
    });

    if (!spaceDriveFolder) {
      return NextResponse.json(
        { error: "Drive folder for this space is missing. Please re-sync." },
        { status: 500 }
      );
    }

    // 2️ - Create Folder in Google Drive
    const drive = createDriveClient(user.accessToken, user.refreshToken, user.id);
    const googleFolderId = await createFolder(drive, name, spaceDriveFolder.googleFolderId);

    if (!googleFolderId) {
      throw new Error("Failed to create folder in Google Drive");
    }

    // 3️ - Save Subject in Database
    const newSubject = await prisma.subject.create({
      data: {
        name,
        spaceId: parentSpace.id,
        userId: user.id,
      },
    });

// 4️ - Cache the new Google Drive Folder ID in DB
    await prisma.driveFolder.create({
      data: {
        name: name,
        googleFolderId,
        userId: user.id,
        type: "SUBJECT",
        spaceId: parentSpace.id,
        subjectId: newSubject.id,
      },
    });

    return NextResponse.json({ success: true, subject: newSubject }, { status: 201 });
  } catch (error) {
    console.error("Create Subject API Error:", error);
    return NextResponse.json(
      { error: "Failed to create subject" },
      { status: 500 }
    );
  }
}