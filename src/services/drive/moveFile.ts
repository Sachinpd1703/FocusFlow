// src/services/drive/moveFile.ts

import { drive_v3 } from "googleapis";
import { handleDriveError } from "./driveErrors";

export async function moveFile(
  drive: drive_v3.Drive,
  fileId: string,
  oldFolderId: string,
  newFolderId: string
): Promise<void> {
  try {
    await drive.files.update({
      fileId,
      addParents: newFolderId,
      removeParents: oldFolderId,
      fields: "id, parents", // Atomic update to prevent orphan files
    });
  } catch (error) {
    handleDriveError(error);
  }
}