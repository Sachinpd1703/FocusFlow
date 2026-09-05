// src/components/marketing/Hero.tsx
"use client";

import {
  Sparkles,
  ArrowRight,
  Play,
  ShieldCheck,
  Clock,
  BookOpen,
  Flame,
  Brain,
  ArrowDown,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-[#FAF6F0] text-[#231A12] pt-6 pb-20 px-4 sm:px-6 lg:px-8 flex flex-col justify-between">
      {/* Background Decorative Grid Patterns */}
      <div className="absolute top-12 left-6 w-48 h-48 opacity-30 pointer-events-none">
        <svg width="100%" height="100%" fill="none">
          <pattern
            id="hero-grid-pattern-left"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="#8C571D" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#hero-grid-pattern-left)" />
        </svg>
      </div>

      <div className="absolute bottom-20 right-8 w-56 h-56 opacity-25 pointer-events-none">
        <svg width="100%" height="100%" fill="none">
          <pattern
            id="hero-grid-pattern-right"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="#8C571D" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#hero-grid-pattern-right)" />
        </svg>
      </div>

      {/* Ambient Radial Soft Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-[#F5E6D3]/60 via-[#F7EFE5]/30 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-10 right-10 w-[450px] h-[450px] bg-[#F3E2CE]/40 blur-3xl pointer-events-none rounded-full" />

      {/* Ambient Scattered Golden Sparkle Stars */}
      <div className="absolute top-20 left-1/4 text-[#E5A54B] opacity-80 pointer-events-none">
        <Sparkles className="w-5 h-5 animate-pulse" />
      </div>
      <div className="absolute top-16 right-1/4 text-[#E5A54B] opacity-70 pointer-events-none">
        <Sparkles className="w-4 h-4" />
      </div>
      <div className="absolute bottom-40 left-16 text-[#E5A54B] opacity-60 pointer-events-none">
        <Sparkles className="w-5 h-5" />
      </div>

      {/* Connecting Golden Glowing SVG Curve Line (Visible on Mobile & Desktop) */}
      <div className="absolute inset-0 z-0 pointer-events-none block overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 1440 900" fill="none">
          {/* Main Curved Line */}
          <path
            d="M 190 380 Q 250 380 270 420 T 360 620 Q 480 720 720 710 T 1080 610 Q 1170 380 1200 360"
            stroke="url(#golden-line-gradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0px 0px 8px rgba(229, 165, 75, 0.6))",
            }}
          />
          {/* Glowing Node Dots */}
          <circle cx="270" cy="420" r="5" fill="#B67B2F" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="680" cy="670" r="5" fill="#B67B2F" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="1080" cy="610" r="5" fill="#B67B2F" stroke="#FFFFFF" strokeWidth="2.5" />

          <defs>
            <linearGradient
              id="golden-line-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#E5A54B" stopOpacity="0.3" />
              <stop offset="35%" stopColor="#D98E2B" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#E5A54B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D98E2B" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-4 sm:pt-8 pb-8">
        
        {/* Top Center AI Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F5EAD9]/80 border border-amber-900/10 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#8C571D] shadow-xs backdrop-blur-xs transition-transform hover:scale-105">
            <Sparkles className="w-4 h-4 text-[#C07E2B]" />
            <span>AI powered study planner</span>
          </div>
        </div>

        {/* Hero Content Grid (Laptop-Style 3-Column Layout Across All Screens) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT FLOATING WIDGETS COLUMN */}
          <div className="order-2 lg:order-1 lg:col-span-3 flex flex-col items-center lg:items-start gap-6 z-20">
            {/* Card 1: Today's Focus */}
            <div className="bg-[#FFFDF9]/90 backdrop-blur-md border border-amber-900/10 rounded-2xl p-5 shadow-[0_16px_40px_rgba(120,80,30,0.08)] w-full max-w-[270px] -rotate-2 hover:rotate-0 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-xl bg-[#F5EAD9] flex items-center justify-center text-[#8C571D] border border-amber-900/10">
                  <BookOpen className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-extrabold text-[#231A12]">
                  Today&apos;s Focus
                </h4>
              </div>

              <div className="space-y-3.5">
                {/* Math */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#3D3228] mb-1">
                    <span>Mathematics</span>
                    <span>82%</span>
                  </div>
                  <div className="h-2 w-full bg-[#EFE7DC] rounded-full overflow-hidden">
                    <div className="h-full bg-[#8C571D] rounded-full w-[82%]" />
                  </div>
                </div>

                {/* Physics */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#3D3228] mb-1">
                    <span>Physics</span>
                    <span>64%</span>
                  </div>
                  <div className="h-2 w-full bg-[#EFE7DC] rounded-full overflow-hidden">
                    <div className="h-full bg-[#A87232] rounded-full w-[64%]" />
                  </div>
                </div>

                {/* Revision */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#3D3228] mb-1">
                    <span>Revision</span>
                    <span>48%</span>
                  </div>
                  <div className="h-2 w-full bg-[#EFE7DC] rounded-full overflow-hidden">
                    <div className="h-full bg-[#C28C4B] rounded-full w-[48%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: 7 Day Streak */}
            <div className="bg-[#FFFDF9]/90 backdrop-blur-md border border-amber-900/10 rounded-2xl p-4 shadow-[0_12px_30px_rgba(120,80,30,0.07)] w-full max-w-[240px] flex items-center gap-3.5 lg:ml-6 rotate-2 hover:rotate-0 transition-all duration-300 hover:shadow-lg">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FDE8D0] to-[#FAD4A8] flex items-center justify-center text-[#D97706] shadow-xs shrink-0 border border-amber-900/10">
                <Flame className="w-5 h-5 fill-[#D97706]" />
              </div>
              <div>
                <h5 className="text-sm font-extrabold text-[#231A12] leading-snug">
                  7 day streak
                </h5>
                <p className="text-xs font-bold text-[#B46D1B]">Keep going!</p>
              </div>
            </div>
          </div>

          {/* CENTER HERO COPY & ACTIONS */}
          <div className="order-1 lg:order-2 lg:col-span-6 text-center space-y-6 z-10 px-2 sm:px-4">
            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#231A12] tracking-tight leading-[1.08] select-none">
              <span>You have tasks.</span>
              <br />
              <span className="inline-block mt-1 sm:mt-2">We create the</span>
              <br />
              {/* FLOW 3D Golden Badge */}
              <div className="relative inline-block mt-3 mb-1">
                <div className="relative z-10 inline-flex items-center justify-center bg-gradient-to-b from-[#BD8234] via-[#9B611D] to-[#7B4611] text-white font-black text-4xl sm:text-6xl md:text-7xl px-8 py-2 sm:px-14 sm:py-3 rounded-2xl sm:rounded-3xl shadow-[0_16px_36px_rgba(123,70,17,0.38),inset_0_2px_4px_rgba(255,255,255,0.4)] border border-amber-300/30 transform hover:scale-[1.02] transition-transform cursor-pointer">
                  <span>FLOW.</span>
                </div>
                {/* Floating Sparkles around FLOW badge */}
                <div className="absolute -top-3 -right-4 text-[#E5A54B] animate-pulse">
                  <Sparkles className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div className="absolute top-1 -right-7 text-[#E5A54B]">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>
            </h1>

            {/* Sub-headline */}
            <p className="text-sm sm:text-base md:text-lg text-[#5A4E42] font-medium max-w-xl mx-auto leading-relaxed">
              FocusFlow helps students turn messy to-do lists and syllabi into
              clear, actionable study plans — powered by AI and designed for focus.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9E6524] to-[#754415] px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-amber-900/20 hover:from-[#8B561D] hover:to-[#64380E] hover:scale-[1.03] transition-all active:scale-95 min-h-[48px]"
              >
                <span>Get started</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <button
                type="button"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/90 border border-amber-900/10 px-7 py-3.5 text-base font-bold text-[#231A12] shadow-sm hover:bg-white hover:shadow-md hover:scale-[1.03] transition-all active:scale-95 min-h-[48px] cursor-pointer"
              >
                <div className="w-5 h-5 rounded-full bg-[#231A12] flex items-center justify-center text-white">
                  <Play className="w-2.5 h-2.5 fill-white ml-0.5" />
                </div>
                <span>Watch demo</span>
              </button>
            </div>

            {/* Bottom Value Props Bar */}
            <div className="pt-6">
              <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-6 bg-white/80 backdrop-blur-md rounded-2xl border border-amber-900/10 px-6 py-3.5 shadow-[0_10px_30px_rgba(100,70,30,0.05)] text-xs sm:text-sm font-semibold text-[#3D3228]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#9E6524]" />
                  <span>No credit card required</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-amber-900/15" />
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#9E6524]" />
                  <span>Free trial</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-amber-900/15" />
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#9E6524]" />
                  <span>Setup in 10 minutes</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FLOATING WIDGETS COLUMN */}
          <div className="order-3 lg:order-3 lg:col-span-3 flex flex-col items-center lg:items-end gap-6 z-20">
            {/* Card 1: AI Study Plan */}
            <div className="relative overflow-hidden bg-[#FFFDF9]/90 backdrop-blur-md border border-amber-900/10 rounded-2xl p-5 shadow-[0_16px_40px_rgba(120,80,30,0.08)] w-full max-w-[270px] rotate-2 hover:rotate-0 transition-all duration-300 hover:shadow-xl">
              {/* Background Concentric SVG Rings */}
              <div className="absolute -top-6 -right-6 w-32 h-32 opacity-15 pointer-events-none">
                <svg viewBox="0 0 100 100" fill="none">
                  <circle cx="80" cy="20" r="30" stroke="#8C571D" strokeWidth="2" />
                  <circle cx="80" cy="20" r="45" stroke="#8C571D" strokeWidth="1.5" />
                  <circle cx="80" cy="20" r="60" stroke="#8C571D" strokeWidth="1" />
                </svg>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-[#F5EAD9] flex items-center justify-center text-[#8C571D]">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-sm font-extrabold text-[#231A12]">
                  AI Study Plan
                </h4>
              </div>

              {/* Schedule List */}
              <div className="space-y-2.5 text-xs mb-4">
                {/* Row 1 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#F5EAD9] text-[#8C571D] text-[11px] font-bold px-2 py-0.5 rounded-md">
                      09:00
                    </span>
                    <span className="font-bold text-[#3D3228]">Mathematics</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>

                {/* Row 2 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#F5EAD9] text-[#8C571D] text-[11px] font-bold px-2 py-0.5 rounded-md">
                      11:00
                    </span>
                    <span className="font-bold text-[#3D3228]">Physics</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>

                {/* Row 3 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#F5EAD9] text-[#8C571D] text-[11px] font-bold px-2 py-0.5 rounded-md">
                      02:00
                    </span>
                    <span className="font-bold text-[#3D3228]">Revision</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                </div>

                {/* Row 4 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#F5EAD9] text-[#8C571D] text-[11px] font-bold px-2 py-0.5 rounded-md">
                      04:00
                    </span>
                    <span className="font-bold text-[#3D3228]">Practice</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-gray-300" />
                </div>
              </div>

              {/* Bottom Tag */}
              <div className="pt-1">
                <div className="inline-flex items-center gap-1.5 bg-[#F5EAD9] text-[#8C571D] text-[11px] font-bold px-3 py-1.5 rounded-full border border-amber-900/10">
                  <Sparkles className="w-3 h-3 text-[#C07E2B]" />
                  <span>Optimized for you</span>
                </div>
              </div>
            </div>

            {/* Card 2: AI Suggestion */}
            <div className="bg-[#FFFDF9]/90 backdrop-blur-md border border-amber-900/10 rounded-2xl p-4 shadow-[0_12px_30px_rgba(120,80,30,0.07)] w-full max-w-[260px] lg:mr-4 -rotate-2 hover:rotate-0 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg bg-[#F5EAD9] flex items-center justify-center text-[#8C571D] border border-amber-900/10">
                  <Brain className="w-4 h-4" />
                </div>
                <h5 className="text-xs font-extrabold text-[#231A12]">
                  AI Suggestion
                </h5>
              </div>
              <p className="text-xs text-[#574C40] leading-relaxed">
                You have <strong className="text-[#231A12]">3 exams</strong> this week. We&apos;ve optimized your study plan.
              </p>
            </div>
          </div>

        </div>

        {/* Scroll Indicator Section */}
        <div className="pt-12 flex flex-col items-center justify-center gap-2 z-10 relative">
          <span className="text-xs font-bold text-[#8C7D6F] tracking-wide">
            Scroll to explore
          </span>

          <div className="relative flex items-center justify-center">
            {/* Dashed Helper Curves */}
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 opacity-40">
              <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                <path
                  d="M 5 2 Q 25 2 35 18"
                  stroke="#8C571D"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              </svg>
            </div>

            <div className="absolute -right-12 top-1/2 -translate-y-1/2 opacity-40">
              <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                <path
                  d="M 35 2 Q 15 2 5 18"
                  stroke="#8C571D"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              </svg>
            </div>

            <a
              href="#features"
              className="w-8 h-8 rounded-full border border-amber-900/15 bg-white/80 shadow-xs flex items-center justify-center text-[#574C40] hover:bg-white hover:scale-110 transition-all"
              aria-label="Scroll down"
            >
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      {/* Organic Bottom Translucent Wave Borders */}
      <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none overflow-hidden">
        <svg
          className="w-full h-full text-[#F2EADF] fill-current opacity-70"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
        >
          <path d="M0,32 C320,70 640,10 960,45 C1280,80 1440,25 1440,25 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
