// src/services/drive/driveErrors.ts

export class DriveServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DriveServiceError";
  }
}

export function handleDriveError(error: unknown): never {
  console.error("Google Drive API Error:", error);

  throw new DriveServiceError(
    "Failed to perform Google Drive operation"
  );
}