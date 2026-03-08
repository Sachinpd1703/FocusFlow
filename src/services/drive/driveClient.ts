// src/services/drive/driveClient.ts
import { google } from "googleapis";
import { getPrismaClient } from "@/lib/prisma";

export function createDriveClient(
  accessToken: string,
  refreshToken: string | null,
  userId: string
) {
  // 1️ - Initialize OAuth2 with Client Credentials
  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    // Redirect URI yahan zaroori nahi hai kyunki hum naya login nahi kara rahe
  );

  // 2️ - Set BOTH tokens. refreshToken is the key to auto-refresh!
  auth.setCredentials({
    access_token: accessToken,
    refresh_token: refreshToken, 
  });

  // 3️ - Event Listener: Jab SDK khud token refresh karega, hum DB update kar denge
  auth.on("tokens", (tokens) => {
    if (tokens.access_token) {
      console.log(`Google token auto-refreshed for user: ${userId}`);
      
      const prisma = getPrismaClient();
      prisma.user.update({
        where: { id: userId },
        data: {
          accessToken: tokens.access_token,
          // Kabhi-kabhi Google naya refresh token bhi deta hai
          ...(tokens.refresh_token ? { refreshToken: tokens.refresh_token } : {}),
        },
      }).catch(err => console.error("Failed to update token in DB:", err));
    }
  });

  return google.drive({ version: "v3", auth });
}