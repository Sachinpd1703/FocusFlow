// src/app/api/workspace/route.ts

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

    // Prisma ka jadoo: Ek hi query me poori hierarchy fetch karo!
    const workspaceTree = await prisma.space.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "asc" }, // Academic, Project, Personal order me
      include: {
        subjects: {
          orderBy: { createdAt: "asc" },
          include: {
            chapters: {
              orderBy: { createdAt: "asc" },
            },
          },
        },
      },
    });

    return NextResponse.json({ success: true, workspace: workspaceTree }, { status: 200 });
  } catch (error) {
    console.error("Fetch Workspace API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch workspace tree" },
      { status: 500 }
    );
  }
}