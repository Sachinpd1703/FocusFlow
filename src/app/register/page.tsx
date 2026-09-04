"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Zap, ArrowRight, Sparkles } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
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
            Create an account
          </h2>
          <p className="mt-2 text-sm font-medium text-[#5A4E42]">
            Get started with AI-powered study plans, notes, and tasks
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
              <label htmlFor="name" className="block text-xs font-extrabold text-[#231A12] mb-1.5">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-amber-900/15 bg-white px-4 py-3 text-sm text-[#231A12] placeholder-[#A49688] outline-none focus:border-[#9E6524] focus:ring-2 focus:ring-[#9E6524]/20 transition-all shadow-xs"
                placeholder="Full Name (optional)"
              />
            </div>
            <div>
              <label htmlFor="email-address" className="block text-xs font-extrabold text-[#231A12] mb-1.5">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-amber-900/15 bg-white px-4 py-3 text-sm text-[#231A12] placeholder-[#A49688] outline-none focus:border-[#9E6524] focus:ring-2 focus:ring-[#9E6524]/20 transition-all shadow-xs"
                placeholder="name@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-xs font-extrabold text-[#231A12] mb-1.5">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-amber-900/15 bg-white px-4 py-3 text-sm text-[#231A12] placeholder-[#A49688] outline-none focus:border-[#9E6524] focus:ring-2 focus:ring-[#9E6524]/20 transition-all shadow-xs"
                placeholder="Password (min 6 chars)"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9E6524] to-[#754415] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-amber-900/15 hover:from-[#8B561D] hover:to-[#64380E] hover:shadow-lg transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
            >
              <span>{loading ? "Creating account..." : "Sign up"}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-amber-900/10" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#FFFDF9] px-3 font-bold text-[#8C7D6F]">Or continue with</span>
            </div>
          </div>

          <div className="mt-6">
            <a
              href="/api/auth/login"
              className="flex w-full items-center justify-center gap-3 rounded-full border border-amber-900/10 bg-white px-4 py-3 text-sm font-bold text-[#231A12] shadow-xs hover:bg-[#FAF6F0] transition-colors"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span>Google</span>
            </a>
          </div>
        </div>

        <div className="text-center text-xs font-semibold text-[#5A4E42]">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-[#9E6524] hover:text-[#754415] hover:underline transition-colors">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

