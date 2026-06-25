export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import { getPrismaClient } from "@/lib/prisma";

const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID
);

export async function GET(req: NextRequest) {
  try {
    const prisma = getPrismaClient();

    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");
    const state = searchParams.get("state");

    const storedState = req.cookies.get("oauth_state")?.value;

    // 1. Validate OAuth state (CSRF protection)
    if (!state || !storedState || state !== storedState) {
      return NextResponse.json(
        { error: "Invalid OAuth state" },
        { status: 400 }
      );
    }

    if (!code) {
      return NextResponse.json(
        { error: "Authorization code missing" },
        { status: 400 }
      );
    }

    // 2. Exchange authorization code for tokens
    const tokenResponse = await fetch(
      "https://oauth2.googleapis.com/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          client_id: process.env.GOOGLE_CLIENT_ID,
          client_secret: process.env.GOOGLE_CLIENT_SECRET,
          redirect_uri: process.env.GOOGLE_REDIRECT_URI,
          grant_type: "authorization_code",
        }),
      }
    );

    const tokenData: {
      id_token?: string;
      access_token?: string;
      refresh_token?: string;
    } = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.id_token) {
      return NextResponse.json(
        { error: "Token exchange failed" },
        { status: 400 }
      );
    }

    // 3. Verify Google ID Token (CRITICAL SECURITY STEP)
    const ticket = await googleClient.verifyIdToken({
      idToken: tokenData.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      return NextResponse.json(
        { error: "Invalid Google token payload" },
        { status: 400 }
      );
    }

    const {
      sub,
      email,
      name,
      picture,
      email_verified,
      iss,
      exp,
    } = payload;

    // 4. Additional Security Validation

    // Ensure token was issued by Google
    if (
      iss !== "https://accounts.google.com" &&
      iss !== "accounts.google.com"
    ) {
      return NextResponse.json(
        { error: "Invalid token issuer" },
        { status: 400 }
      );
    }

    // Ensure email exists and verified
    if (!email || !email_verified) {
      return NextResponse.json(
        { error: "Email not verified by Google" },
        { status: 400 }
      );
    }

    // Ensure token not expired
    if (!exp || Date.now() >= exp * 1000) {
      return NextResponse.json(
        { error: "Google token expired" },
        { status: 400 }
      );
    }

    // 5. Find or Create User
    let isNew = false;
    let user = await prisma.user.findUnique({
      where: { googleId: sub },
    });

    if (!user) {
      isNew = true;
      user = await prisma.user.create({
        data: {
          googleId: sub,
          email,
          name,
          profilePicture: picture,
          accessToken: tokenData.access_token,
          refreshToken: tokenData.refresh_token,
        },
      });
    } else {
      // Update tokens if they exist
      if (tokenData.access_token || tokenData.refresh_token) {
        user = await prisma.user.update({
          where: { id: user.id },
          data: {
            ...(tokenData.access_token && { accessToken: tokenData.access_token }),
            ...(tokenData.refresh_token && { refreshToken: tokenData.refresh_token }),
          },
        });
      }
    }

    // 6. Generate Custom Application JWT
    const appToken = jwt.sign(
      {
        userId: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "7d",
      }
    );

    // 7. Redirect to Dashboard or Setup Password onboarding page
    const redirectUrl = isNew
      ? new URL("/setup-password", req.url)
      : new URL("/dashboard", req.url);

    const response = NextResponse.redirect(redirectUrl);

    // 8. Set Secure httpOnly Cookie
    response.cookies.set("focusflow_token", appToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    // Clear OAuth state cookie
    response.cookies.set("oauth_state", "", {
      httpOnly: true,
      expires: new Date(0),
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("OAuth Callback Error:", error);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}