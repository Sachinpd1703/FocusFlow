// src/services/drive/initializeFolders.ts

import { drive_v3 } from "googleapis";
import { getPrismaClient } from "@/lib/prisma";
import { createFolder } from "./createFolder";

export async function initializeUserDriveFolders(
  drive: drive_v3.Drive,
  userId: string
) {
  try {
    const prisma = getPrismaClient();

    // 1️ - Check if root folder already exists in DB
    const existingRoot = await prisma.driveFolder.findFirst({
      where: {
        userId: userId,
        type: "ROOT",
      },
    });

    // Agar pehle se hai, toh hume kuch nahi karna
    if (existingRoot) {
      return { success: true, message: "Folders already initialized" };
    }

    // 2️ - Create Root Folder in Google Drive
    const rootDriveFolderId = await createFolder(drive, "FocusFlow");

    // Save Root Folder to DB
    const rootRecord = await prisma.driveFolder.create({
      data: {
        googleFolderId: rootDriveFolderId,
        name: "FocusFlow",
        type: "ROOT",
        userId: userId,
      },
    });

    // 3️ - Define Subfolders
    const subfolders = [
      { name: "Academic", type: "SPACE" },
      { name: "Project", type: "SPACE" },
      { name: "Personal", type: "SPACE" },
      { name: "Recent", type: "RECENT" },
    ] as const;


    // 4️ - Create Subfolders in Drive & Save to DB
    for (const folder of subfolders) {
      const subFolderDriveId = await createFolder(
        drive,
        folder.name,
        rootDriveFolderId // Parent is the FocusFlow root folder
      );

      let newSpaceId = undefined;
      if (folder.type === "SPACE") {
        const newSpace = await prisma.space.create({
          data: {
            name: folder.name,
            type: folder.name.toUpperCase() as "ACADEMIC" | "PROJECT" | "PERSONAL", 
            userId: userId,
          },
        });
        newSpaceId = newSpace.id;
      }

      await prisma.driveFolder.create({
        data: {
          googleFolderId: subFolderDriveId,
          name: folder.name,
          type: folder.type,
          userId: userId,
          parentId: rootRecord.id,
          spaceId: newSpaceId,
        },
      });
    }

    return { success: true, message: "FocusFlow folder structure created successfully" };
  } catch (error) {
    console.error("Folder Initialization Error:", error);
    throw new Error("Failed to initialize Google Drive folders");
  }
}