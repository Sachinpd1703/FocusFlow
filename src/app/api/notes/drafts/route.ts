// src/app/api/notes/drafts/route.ts

import { NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/prisma";
import { getUser } from "@/lib/auth/getUser";

export async function GET() {
  try {
    const prisma = getPrismaClient();
    const user = await getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Sirf metadata fetch kar rahe hain, Drive se JSON content nahi (taaki fast rahe)
    const drafts = await prisma.note.findMany({
      where: {
        userId: user.id,
        status: "DRAFT",
      },
      orderBy: {
        updatedAt: "desc", // Latest edited notes sabse upar
      },
    });

    return NextResponse.json({ success: true, notes: drafts }, { status: 200 });
  } catch (error) {
    console.error("Fetch Drafts API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch draft notes" },
      { status: 500 }
    );
  }
}