"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Zap, ArrowRight, Sparkles } from "lucide-react";

export default function SetupPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/setup-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to set password");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#FAF6F0] text-[#231A12] px-4 py-12 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Radial Glows */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(245,234,217,0.8)_0%,rgba(250,246,240,0)_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(75%_120%_at_50%_100%,rgba(245,234,217,0.6)_0%,rgba(250,246,240,0)_75%)]" />

      {/* Decorative Golden Sparkles */}
      <div className="absolute top-16 left-12 text-[#E5A54B] opacity-60 pointer-events-none">
        <Sparkles className="w-5 h-5 animate-pulse" />
      </div>
      <div className="absolute bottom-20 right-16 text-[#E5A54B] opacity-60 pointer-events-none">
        <Sparkles className="w-6 h-6" />
      </div>

      {/* Main Glass Card */}
      <div className="relative z-10 w-full max-w-md space-y-8 rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/95 p-8 sm:p-10 shadow-[0_20px_60px_rgba(120,80,30,0.08)] backdrop-blur-md">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#D99A43] to-[#8C5217] flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
              <Zap className="h-5 w-5 text-white fill-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-[#231A12]">
              FocusFlow
            </span>
          </Link>

          <h2 className="mt-6 text-3xl font-black tracking-tight text-[#231A12]">
            Secure Your Access
          </h2>
          <p className="mt-2 text-sm font-medium text-[#5A4E42]">
            Set an optional password to log in on other devices seamlessly
          </p>
        </div>

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs font-bold text-rose-700 shadow-xs">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-xs font-extrabold text-[#231A12] mb-1.5">
                New Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-amber-900/15 bg-white px-4 py-3 text-sm text-[#231A12] placeholder-[#A49688] outline-none focus:border-[#9E6524] focus:ring-2 focus:ring-[#9E6524]/20 transition-all shadow-xs"
                placeholder="Choose Password (min 6 chars)"
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-extrabold text-[#231A12] mb-1.5">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-2xl border border-amber-900/15 bg-white px-4 py-3 text-sm text-[#231A12] placeholder-[#A49688] outline-none focus:border-[#9E6524] focus:ring-2 focus:ring-[#9E6524]/20 transition-all shadow-xs"
                placeholder="Confirm Password"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9E6524] to-[#754415] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-amber-900/15 hover:from-[#8B561D] hover:to-[#64380E] hover:shadow-lg transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
            >
              <span>{loading ? "Saving..." : "Set Password & Continue"}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handleSkip}
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-full border border-amber-900/10 bg-white px-5 py-3 text-sm font-bold text-[#5A4E42] shadow-xs hover:bg-[#FAF6F0] transition-colors cursor-pointer"
            >
              Skip for now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

