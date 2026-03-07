// src/services/drive/createFile.ts

import { drive_v3 } from "googleapis";
import { handleDriveError } from "./driveErrors";
import { NoteContent } from "@/types/noteContent";

export async function createFile(
  drive: drive_v3.Drive,
  folderId: string,
  fileName: string,
  content: NoteContent
): Promise<string> {
  try {
    const response = await drive.files.create({
      requestBody: {
        name: fileName,
        parents: [folderId],
      },
      media: {
        mimeType: "application/json",
        body: JSON.stringify(content),
      },
      fields: "id",
    });

    if (!response.data.id) {
      throw new Error("File creation failed");
    }

    return response.data.id;
  } catch (error) {
    handleDriveError(error);
  }
}