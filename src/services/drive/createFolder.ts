// src/services/drive/createFolder.ts

import { drive_v3 } from "googleapis";
import { handleDriveError } from "./driveErrors";

export async function createFolder(
  drive: drive_v3.Drive,
  name: string,
  parentId?: string
): Promise<string> {
  try {
    const response = await drive.files.create({
      requestBody: {
        name,
        mimeType: "application/vnd.google-apps.folder",
        parents: parentId ? [parentId] : undefined,
      },
      fields: "id",
    });

    if (!response.data.id) {
      throw new Error("Folder creation failed");
    }

    return response.data.id;
  } catch (error) {
    handleDriveError(error);
  }
}