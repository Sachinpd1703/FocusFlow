export const runtime = "nodejs";

import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({
    message: "Logged out successfully",
  });

  response.cookies.set("focusflow_token", "", {
    expires: new Date(0),
    path: "/",
  });

  return response;
} 