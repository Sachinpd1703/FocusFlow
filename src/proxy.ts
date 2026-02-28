// src/proxy.ts

import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 🔹 Only protect /dashboard routes
  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  const token = req.cookies.get("focusflow_token")?.value;

  console.log("🔐 Proxy triggered for:", pathname);
  console.log("🍪 Token:", token ? "Present" : "Missing");

  if (!token) {
    console.log("❌ No token. Redirecting to /"); 
    return NextResponse.redirect(new URL("/", req.url));
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET as string);

    console.log("✅ JWT verified successfully");
    return NextResponse.next();
  } catch (error) {
    console.log("❌ JWT verification failed:", error);

    const response = NextResponse.redirect(new URL("/", req.url));

    // Clear invalid token
    response.cookies.set("focusflow_token", "", {
      expires: new Date(0),
      path: "/",
    });

    return response;
  }
}