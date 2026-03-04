// src/services/drive/deleteFile.ts

import { drive_v3 } from "googleapis";
import { handleDriveError } from "./driveErrors";

export async function deleteFile(
  drive: drive_v3.Drive,
  fileId: string
): Promise<void> {
  try {
    await drive.files.delete({
      fileId,
    });
  } catch (error) {
    handleDriveError(error);
  }
}