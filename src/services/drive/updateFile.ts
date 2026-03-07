// src/services/drive/updateFile.ts

import { drive_v3 } from "googleapis";
import { handleDriveError } from "./driveErrors";
import { NoteContent } from "@/types/noteContent";

export async function updateFile(
  drive: drive_v3.Drive,
  fileId: string,
  content: NoteContent
): Promise<void> {
  try {
    await drive.files.update({
      fileId,
      media: {
        mimeType: "application/json",
        body: JSON.stringify(content),
      },
    });
  } catch (error) {
    handleDriveError(error);
  }
}