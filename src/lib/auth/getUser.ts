import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { getPrismaClient } from "@/lib/prisma";

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  profilePicture?: string;
  accessToken?: string; // For Google Drive access
  refreshToken: string | null; // Google Drive refresh token
}

export async function getUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("focusflow_token")?.value;

    if (!token) {
      return null;
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
      email: string;
    };

    if (!decoded.userId) {
      return null;
    }

    // Get user from database
    const prisma = getPrismaClient();
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        name: true,
        profilePicture: true,
        accessToken: true,
        refreshToken: true,
      },
    });

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name || undefined,
      profilePicture: user.profilePicture || undefined,
      accessToken: user.accessToken || undefined,
      refreshToken: user.refreshToken || null,
    };
  } catch (error) {
    console.error("Error getting user:", error);
    return null;
  }
}