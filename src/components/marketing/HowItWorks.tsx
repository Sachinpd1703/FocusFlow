// src/components/marketing/HowItWorks.tsx

import { Keyboard, Brain, CalendarCheck, ChevronRight } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-black py-24" id="how-it-works">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(62%_100%_at_50%_0%,rgba(139,92,246,0.24)_0%,rgba(0,0,0,0)_72%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(75%_120%_at_50%_100%,rgba(139,92,246,0.16)_0%,rgba(0,0,0,0)_75%)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-flex rounded-full border border-[#8b5cf6]/60 bg-[#8b5cf6]/20 px-7 py-2 text-sm font-semibold text-[#ddd6fe] md:text-base">
            How it Works
          </span>
          <h2 className="mt-6 text-3xl font-black tracking-tight text-white md:text-5xl">
            From Chaos to Clarity in 3 Steps.
          </h2>
          <p className="mt-4 text-sm text-white/70 md:text-lg">
            A simple workflow that turns tasks into focused daily execution.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">

          {/* Connecting Line */}
          <div className="hidden md:block absolute top-16 left-[16.66%] right-[16.66%] h-0.5">
            <svg
              className="w-full h-24"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="lineGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#c4b5fd" />
                </linearGradient>
              </defs>
              <path
                d="M 0 50 Q 25 20, 50 50 T 100 50"
                stroke="url(#lineGradient)"
                strokeWidth="0.65"
                fill="none"
                strokeDasharray="4 4"
                opacity="0.8"
              />
            </svg>

            {/* Arrows */}
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">
              <ChevronRight className="w-6 h-6 text-[#8b5cf6]" strokeWidth={3} />
            </div>
            <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2">
              <ChevronRight className="w-6 h-6 text-[#c4b5fd]" strokeWidth={3} />
            </div>
          </div>

          {/* Step 1 */}
          <div className="text-center relative z-10 rounded-3xl border border-[#8b5cf6]/70 bg-[#030a25] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#8b5cf6]/90">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-linear-to-br from-[#8b5cf6] to-[#c4b5fd] rounded-full flex items-center justify-center shadow-[0_12px_40px_rgba(139,92,246,0.35)]">
                <Keyboard className="w-12 h-12 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="inline-flex items-center justify-center w-8 h-8 bg-[#8b5cf6]/20 text-[#ddd6fe] rounded-full font-bold mb-4 border border-[#8b5cf6]/40">
              1
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
              Dump Your Tasks
            </h3>
            <p className="text-white/65 max-w-xs mx-auto">
              Just type your syllabus or to-do list in natural language.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center relative z-10 rounded-3xl border border-[#8b5cf6]/70 bg-[#030a25] p-7 shadow-[0_0_0_1px_rgba(139,92,246,0.2)_inset] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(139,92,246,0.22)]">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-linear-to-br from-[#8b5cf6] to-[#c4b5fd] rounded-full flex items-center justify-center shadow-[0_12px_40px_rgba(139,92,246,0.35)]">
                <Brain className="w-12 h-12 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="inline-flex items-center justify-center w-8 h-8 bg-[#8b5cf6]/20 text-[#ddd6fe] rounded-full font-bold mb-4 border border-[#8b5cf6]/40">
              2
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
              AI Processing
            </h3>
            <p className="text-white/65 max-w-xs mx-auto">
              Our engine analyzes deadlines, difficulty, and your energy levels.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center relative z-10 rounded-3xl border border-[#8b5cf6]/70 bg-[#030a25] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#8b5cf6]/90">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-linear-to-br from-[#8b5cf6] to-[#c4b5fd] rounded-full flex items-center justify-center shadow-[0_12px_40px_rgba(139,92,246,0.35)]">
                <CalendarCheck className="w-12 h-12 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="inline-flex items-center justify-center w-8 h-8 bg-[#8b5cf6]/20 text-[#ddd6fe] rounded-full font-bold mb-4 border border-[#8b5cf6]/40">
              3
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
              Get Your Flow
            </h3>
            <p className="text-white/65 max-w-xs mx-auto">
              Receive a perfectly balanced study schedule instantly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
