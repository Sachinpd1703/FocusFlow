import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FocusFlow",
  description: "Privacy-first AI-powered notes and task system for students",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
