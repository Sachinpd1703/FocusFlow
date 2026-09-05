// src/components/marketing/Features.tsx
"use client";

import { Circle, ThumbsUp, Zap, Sparkles } from "lucide-react";

export default function Features() {
  return (
    <section className="relative overflow-hidden bg-[#FAF6F0] py-12 sm:py-20 lg:py-24 text-[#231A12]" id="features">
      {/* Background Soft Glows & Grids */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(245,234,217,0.7)_0%,rgba(250,246,240,0)_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(75%_120%_at_50%_100%,rgba(245,234,217,0.5)_0%,rgba(250,246,240,0)_72%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto mb-10 sm:mb-16 max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-900/10 bg-[#F5EAD9]/80 px-6 py-2 text-xs sm:text-sm font-bold text-[#8C571D] shadow-xs backdrop-blur-xs">
            <Sparkles className="w-4 h-4 text-[#C07E2B]" />
            <span>Features</span>
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#231A12]">
            What you get
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A4E42] font-medium leading-relaxed">
            Everything you need to ace your exam. Smart tools for students, by students.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3">
          {/* Card 1: AI Auto-Scheduler */}
          <article className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/90 backdrop-blur-md p-5 sm:p-7 shadow-[0_16px_40px_rgba(120,80,30,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-amber-900/20">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-900/10 bg-[#F5EAD9] text-[#8C571D]">
              <Zap className="h-6 w-6 fill-[#8C571D]" />
            </div>
            <h3 className="text-xl font-bold text-[#231A12] md:text-2xl">
              AI Auto-Scheduler
            </h3>
            <p className="mt-3 text-sm text-[#5A4E42] leading-relaxed">
              Launch production-ready study plans in minutes with prebuilt scheduling blocks.
            </p>

            <div className="mt-6">
              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[#8C571D]/70 mb-3">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl border border-amber-900/10 bg-[#FAF1E4] p-3 shadow-xs">
                  <p className="text-xs font-extrabold text-[#231A12]">
                    Data Structure - Arrays
                  </p>
                  <p className="text-[11px] font-bold text-[#8C571D]">
                    9:00 AM - 11:00 AM
                  </p>
                </div>
                <div className="rounded-xl border border-amber-900/10 bg-[#FAF1E4]/70 p-3 shadow-xs">
                  <p className="text-xs font-extrabold text-[#231A12]">
                    Physics - Mechanics
                  </p>
                  <p className="text-[11px] font-bold text-[#8C571D]">
                    2:00 PM - 4:00 PM
                  </p>
                </div>
                <div className="rounded-xl border border-amber-900/10 bg-[#FAF1E4]/40 p-3 shadow-xs">
                  <p className="text-xs font-extrabold text-[#231A12]">
                    Chemistry - Organic
                  </p>
                  <p className="text-[11px] font-bold text-[#8C571D]">
                    6:00 PM - 7:30 PM
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Card 2: Deep Focus Mode */}
          <article className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/90 backdrop-blur-md p-5 sm:p-7 shadow-[0_16px_40px_rgba(120,80,30,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-amber-900/20">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-900/10 bg-[#F5EAD9] text-[#8C571D]">
              <ThumbsUp className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-[#231A12] md:text-2xl">
              Deep Focus Mode
            </h3>
            <p className="mt-3 text-sm text-[#5A4E42] leading-relaxed">
              25:00 timer with distraction blocking that keeps you locked in.
            </p>

            <div className="mt-8 flex justify-center">
              <div className="relative h-44 w-44">
                <svg className="h-44 w-44 -rotate-90" viewBox="0 0 176 176">
                  <circle cx="88" cy="88" r="70" stroke="#EFE7DC" strokeWidth="14" fill="none" />
                  <circle
                    cx="88"
                    cy="88"
                    r="70"
                    stroke="url(#focusGoldenGradient)"
                    strokeWidth="14"
                    fill="none"
                    strokeDasharray="439.8"
                    strokeDashoffset="98"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="focusGoldenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D99A43" />
                      <stop offset="100%" stopColor="#8C5217" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-4xl font-extrabold text-[#231A12]">
                  25:00
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between rounded-2xl bg-[#F5EAD9]/70 border border-amber-900/10 px-5 py-3.5">
              <span className="text-sm font-extrabold text-[#231A12]">Block Distractions</span>
              <div className="relative h-7 w-14 rounded-full bg-gradient-to-r from-[#9E6524] to-[#754415] p-1">
                <div className="absolute right-1 top-1 h-5 w-5 rounded-full bg-white shadow-xs" />
              </div>
            </div>
          </article>

          {/* Card 3: Performance Analytics */}
          <article className="rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/90 backdrop-blur-md p-5 sm:p-7 shadow-[0_16px_40px_rgba(120,80,30,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-amber-900/20">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-900/10 bg-[#F5EAD9] text-[#8C571D]">
              <Circle className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-[#231A12] md:text-2xl">
              Performance Analytics
            </h3>
            <p className="mt-3 text-sm text-[#5A4E42] leading-relaxed">
              Visual progress trends with weekly learning metrics at a glance.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-amber-900/10 bg-[#FAF1E4]/80 p-4">
              <svg className="h-36 w-full" viewBox="0 0 320 120" preserveAspectRatio="none">
                <path
                  d="M 0 110 L 0 95 L 40 86 L 80 76 L 120 68 L 160 63 L 200 58 L 240 50 L 280 40 L 320 34 L 320 110 Z"
                  fill="url(#analyticsGoldenFill)"
                />
                <path
                  d="M 0 95 L 40 86 L 80 76 L 120 68 L 160 63 L 200 58 L 240 50 L 280 40 L 320 34"
                  fill="none"
                  stroke="#9E6524"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="analyticsGoldenFill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#C07E2B" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#C07E2B" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-xl sm:text-2xl font-black text-[#231A12] md:text-3xl">24.5h</p>
                <p className="mt-1 text-xs font-bold text-[#5A4E42]">This Week</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-[#8C571D] md:text-3xl">+18%</p>
                <p className="mt-1 text-xs font-bold text-[#5A4E42]">vs Last Week</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-[#231A12] md:text-3xl">94%</p>
                <p className="mt-1 text-xs font-bold text-[#5A4E42]">Goal Progress</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}