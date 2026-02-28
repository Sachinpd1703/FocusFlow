// src/app/api/me/route.ts
// This API route returns the authenticated user's profile information.
// It verifies the JWT from the cookie, fetches the user from the database, and returns the user data in JSON format.
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { getPrismaClient } from "@/lib/prisma";

interface AppJwtPayload {
  userId: string;
  email: string;
  iat: number;
  exp: number;
}

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("focusflow_token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    let decoded: AppJwtPayload;

    try {
      decoded = jwt.verify(
        token,
        process.env.JWT_SECRET as string
      ) as AppJwtPayload;
    } catch {
      return NextResponse.json(
        { error: "Invalid session" },
        { status: 401 }
      );
    }

    const prisma = getPrismaClient();

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        name: true,
        profilePicture: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ user });

  } catch (error) {
    console.error("GET /api/me error:", error);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}