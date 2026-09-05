// src/components/marketing/HowItWorks.tsx
"use client";

import { Keyboard, Brain, CalendarCheck, ChevronRight, Sparkles } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#FAF6F0] py-12 sm:py-20 lg:py-24 text-[#231A12]" id="how-it-works">
      {/* Background Soft Glows */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(62%_100%_at_50%_0%,rgba(245,234,217,0.7)_0%,rgba(250,246,240,0)_72%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(75%_120%_at_50%_100%,rgba(245,234,217,0.5)_0%,rgba(250,246,240,0)_75%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-900/10 bg-[#F5EAD9]/80 px-6 py-2 text-xs sm:text-sm font-bold text-[#8C571D] shadow-xs backdrop-blur-xs">
            <Sparkles className="w-4 h-4 text-[#C07E2B]" />
            <span>How it Works</span>
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#231A12]">
            From Chaos to Clarity in 3 Steps.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A4E42] font-medium leading-relaxed max-w-xl mx-auto">
            A simple workflow that turns tasks into focused daily execution.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-16 left-[16.66%] right-[16.66%] h-0.5 pointer-events-none">
            <svg
              className="w-full h-24"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="howItWorksGoldenGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#D99A43" />
                  <stop offset="100%" stopColor="#8C5217" />
                </linearGradient>
              </defs>
              <path
                d="M 0 50 Q 25 20, 50 50 T 100 50"
                stroke="url(#howItWorksGoldenGradient)"
                strokeWidth="1.5"
                fill="none"
                strokeDasharray="4 4"
                opacity="0.8"
              />
            </svg>

            {/* Arrows */}
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">
              <ChevronRight className="w-6 h-6 text-[#9E6524]" strokeWidth={3} />
            </div>
            <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2">
              <ChevronRight className="w-6 h-6 text-[#8C5217]" strokeWidth={3} />
            </div>
          </div>

          {/* Step 1 */}
          <div className="text-center relative z-10 rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/90 backdrop-blur-md p-6 sm:p-8 shadow-[0_16px_40px_rgba(120,80,30,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#D99A43] to-[#8C5217] rounded-3xl flex items-center justify-center shadow-lg shadow-amber-900/15">
                <Keyboard className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="inline-flex items-center justify-center w-8 h-8 bg-[#F5EAD9] text-[#8C571D] rounded-full font-extrabold mb-4 border border-amber-900/10 text-sm">
              1
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-[#231A12] mb-3">
              Dump Your Tasks
            </h3>
            <p className="text-[#5A4E42] text-sm leading-relaxed max-w-xs mx-auto font-medium">
              Just type your syllabus or to-do list in natural language.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center relative z-10 rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/90 backdrop-blur-md p-6 sm:p-8 shadow-[0_16px_40px_rgba(120,80,30,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#D99A43] to-[#8C5217] rounded-3xl flex items-center justify-center shadow-lg shadow-amber-900/15">
                <Brain className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="inline-flex items-center justify-center w-8 h-8 bg-[#F5EAD9] text-[#8C571D] rounded-full font-extrabold mb-4 border border-amber-900/10 text-sm">
              2
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-[#231A12] mb-3">
              AI Processing
            </h3>
            <p className="text-[#5A4E42] text-sm leading-relaxed max-w-xs mx-auto font-medium">
              Our engine analyzes deadlines, difficulty, and your energy levels.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center relative z-10 rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/90 backdrop-blur-md p-6 sm:p-8 shadow-[0_16px_40px_rgba(120,80,30,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#D99A43] to-[#8C5217] rounded-3xl flex items-center justify-center shadow-lg shadow-amber-900/15">
                <CalendarCheck className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="inline-flex items-center justify-center w-8 h-8 bg-[#F5EAD9] text-[#8C571D] rounded-full font-extrabold mb-4 border border-amber-900/10 text-sm">
              3
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-[#231A12] mb-3">
              Get Your Flow
            </h3>
            <p className="text-[#5A4E42] text-sm leading-relaxed max-w-xs mx-auto font-medium">
              Receive a perfectly balanced study schedule instantly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

