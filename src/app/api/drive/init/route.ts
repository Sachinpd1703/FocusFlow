// src/app/api/drive/init/route.ts

import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth/getUser"; // Ya jo bhi tumhara auth helper hai (e.g., "@/lib/auth/getUser")
import { createDriveClient, initializeUserDriveFolders } from "@/services/drive";

export async function POST() {
  try {
    // 1️ - Get authenticated user
    const user = await getUser();

    if (!user || !user.accessToken) {
      return NextResponse.json(
        { error: "Unauthorized or Drive token missing" },
        { status: 401 }
      );
    }

    // 2️ - Create Drive Client
    const drive = createDriveClient(user.accessToken);

    // 3️ - Initialize Folders
    const result = await initializeUserDriveFolders(drive, user.id);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Init Drive API Error:", error);
    return NextResponse.json(
      { error: "Failed to initialize drive folders" },
      { status: 500 }
    );
  }
}