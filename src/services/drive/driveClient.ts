// src/services/drive/driveClient.ts

import { google, drive_v3 } from "googleapis";

export function createDriveClient(accessToken: string): drive_v3.Drive {
  if (!accessToken) {
    throw new Error("Google Drive access token missing");
  }

  const auth = new google.auth.OAuth2();

  auth.setCredentials({
    access_token: accessToken,
  });

  return google.drive({
    version: "v3",
    auth,
  });
}