// src/services/drive/getFile.ts

import { drive_v3 } from "googleapis";
import { handleDriveError } from "./driveErrors";
import { NoteContent } from "@/types/noteContent";

export async function getFile(
  drive: drive_v3.Drive,
  fileId: string
): Promise<NoteContent> {
  try {
    const response = await drive.files.get(
      {
        fileId,
        alt: "media",
      },
      {
        responseType: "json",
      }
    );

    // Google API typing returns Schema$File, but with alt=media we get file content.
    return response.data as unknown as NoteContent;
  } catch (error) {
    handleDriveError(error);
  }
}