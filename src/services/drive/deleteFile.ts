// src/services/drive/deleteFile.ts

import { drive_v3 } from "googleapis";

export async function deleteFile(
  drive: drive_v3.Drive,
  fileId: string
): Promise<boolean> {
  try {
    await drive.files.delete({
      fileId,
    });
    return true;
  } catch (error) {
    // Agar file Drive me pehle hi delete ho chuki hai (404), toh hum usko error nahi manenge
    const err = error as { status?: number; code?: number };
    if (err.status === 404 || err.code === 404) {
      return true;
    }
    console.error("Error deleting file from Google Drive:", error);
    throw new Error("Failed to delete file from Google Drive");
  }
}