// src/components/marketing/Features.tsx

import { Circle, ThumbsUp, Zap } from "lucide-react";

export default function Features() {
  return (
    <section className="relative overflow-hidden bg-black py-24" id="features">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(65%_100%_at_50%_0%,rgba(139,92,246,0.3)_0%,rgba(0,0,0,0)_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(80%_120%_at_50%_100%,rgba(139,92,246,0.24)_0%,rgba(0,0,0,0)_72%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-[#8b5cf6]/70 bg-[#8b5cf6]/25 px-7 py-2 text-sm font-semibold text-[#ddd6fe] md:text-base">
            Features
          </span>
          <h2 className="mt-6 text-3xl font-black tracking-tight text-white md:text-5xl">
            What you get
          </h2>
          <p className="mt-3 text-sm text-white/70 md:text-lg">
            Everything you need to ace your exam. Smart tools for students, by
            students.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="feature-card rounded-3xl border border-[#8b5cf6]/55 bg-[#0a121d] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8b5cf6]/90 hover:shadow-[0_16px_50px_rgba(139,92,246,0.35)]">
            <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#8b5cf6]/55 text-[#ddd6fe]">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-white md:text-2xl">AI Auto-Scheduler</h3>
            <p className="mt-3 text-sm text-white/60 md:text-base">
              Launch production-ready plans in minutes with prebuilt scheduling
              blocks.
            </p>

            <div className="mt-6">
              <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-indigo-100/50 md:text-xs">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>

              <div className="ff-schedule-list mt-3 space-y-2.5">
                <div className="ff-schedule-item rounded-xl border border-[#7c93af]/45 bg-[#d9e4f0] p-3">
                  <p className="text-sm font-semibold text-[#24364b] md:text-base">Data Structure - Arrays</p>
                  <p className="text-xs text-[#3a4f67] md:text-sm">9:00 AM - 11:00 AM</p>
                </div>
                <div className="ff-schedule-item rounded-xl border border-[#8da3bd]/45 bg-[#e2eaf3] p-3">
                  <p className="text-sm font-semibold text-[#2d4057] md:text-base">Physics - Mechanics</p>
                  <p className="text-xs text-[#465d77] md:text-sm">2:00 PM - 4:00 PM</p>
                </div>
                <div className="ff-schedule-item rounded-xl border border-[#94a9c2]/45 bg-[#ebf1f7] p-3">
                  <p className="text-sm font-semibold text-[#31465e] md:text-base">Chemistry - Organic</p>
                  <p className="text-xs text-[#4a617b] md:text-sm">6:00 PM - 7:30 PM</p>
                </div>
              </div>
            </div>
          </article>

          <article className="feature-card rounded-3xl border border-[#8b5cf6]/80 bg-[#0a121d] p-6 shadow-[0_0_0_1px_rgba(139,92,246,0.35)_inset] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(139,92,246,0.3)]">
            <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#8b5cf6]/55 text-[#ddd6fe]">
              <ThumbsUp className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-white md:text-2xl">Deep Focus Mode</h3>
            <p className="mt-3 text-sm text-white/60 md:text-base">
              25:00 timer with distraction blocking that keeps you locked in.
            </p>

            <div className="mt-8 flex justify-center">
              <div className="ff-focus-dial relative h-44 w-44">
                <svg className="h-44 w-44 -rotate-90" viewBox="0 0 176 176">
                  <circle cx="88" cy="88" r="70" stroke="#cbd5e1" strokeOpacity="0.35" strokeWidth="14" fill="none" />
                  <circle
                    className="ff-focus-ring"
                    cx="88"
                    cy="88"
                    r="70"
                    stroke="url(#focusGradient)"
                    strokeWidth="14"
                    fill="none"
                    strokeDasharray="439.8"
                    strokeDashoffset="98"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="focusGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#c4b5fd" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white md:text-5xl">
                  25:00
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between rounded-2xl bg-slate-200/95 px-5 py-4">
              <span className="text-base font-semibold text-slate-700 md:text-lg">Block Distractions</span>
              <div className="ff-toggle-track relative h-8 w-16 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#a78bfa]">
                <div className="ff-toggle-knob absolute right-1 top-1 h-6 w-6 rounded-full bg-white" />
              </div>
            </div>
          </article>

          <article className="feature-card rounded-3xl border border-[#8b5cf6]/55 bg-[#0a121d] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8b5cf6]/90 hover:shadow-[0_16px_50px_rgba(139,92,246,0.35)]">
            <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#8b5cf6]/55 text-[#ddd6fe]">
              <Circle className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-white md:text-2xl">Performance Analytics</h3>
            <p className="mt-3 text-sm text-white/60 md:text-base">
              Visual progress trends with weekly learning metrics at a glance.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-[#8b5cf6]/35 bg-[#8b5cf6]/15 p-4">
              <svg className="ff-analytics-svg h-36 w-full" viewBox="0 0 320 120" preserveAspectRatio="none">
                <path
                  className="ff-analytics-area"
                  d="M 0 110 L 0 95 L 40 86 L 80 76 L 120 68 L 160 63 L 200 58 L 240 50 L 280 40 L 320 34 L 320 110 Z"
                  fill="url(#analyticsFill)"
                />
                <path
                  className="ff-analytics-line"
                  d="M 0 95 L 40 86 L 80 76 L 120 68 L 160 63 L 200 58 L 240 50 L 280 40 L 320 34"
                  fill="none"
                  stroke="#c4b5fd"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="analyticsFill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-3xl font-bold text-white md:text-4xl">24.5h</p>
                <p className="mt-1 text-sm text-white/65">This Week</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#c4b5fd] md:text-4xl">+18%</p>
                <p className="mt-1 text-sm text-white/65">vs Last Week</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#b4c6da] md:text-4xl">94%</p>
                <p className="mt-1 text-sm text-white/65">Goal Progress</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}