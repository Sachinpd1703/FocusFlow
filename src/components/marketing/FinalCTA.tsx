// src/components/marketing/FinalCTA.tsx
"use client";

import { Sparkles, ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#FAF6F0] py-12 sm:py-20 lg:py-24 text-[#231A12]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(245,234,217,0.6)_0%,rgba(250,246,240,0)_75%)]" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl sm:rounded-4xl border border-amber-900/15 bg-gradient-to-br from-[#FFFDF9] via-[#FAF1E4] to-[#F3E5D0] p-6 sm:p-12 lg:p-16 shadow-[0_24px_60px_rgba(120,80,30,0.12)]">
          {/* Glowing Ambient Orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#E5A54B] rounded-full blur-[128px] opacity-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D99A43] rounded-full blur-[100px] opacity-15 pointer-events-none" />

          {/* Floating Sparkles */}
          <div className="absolute top-8 left-12 text-[#C07E2B] opacity-70 animate-pulse">
            <Sparkles className="w-7 h-7" />
          </div>
          <div className="absolute top-16 right-20 text-[#C07E2B] opacity-60 animate-pulse [animation-delay:500ms]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="absolute bottom-12 left-24 text-[#C07E2B] opacity-70 animate-pulse [animation-delay:1000ms]">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="absolute bottom-20 right-16 text-[#C07E2B] opacity-60 animate-pulse [animation-delay:1500ms]">
            <Sparkles className="w-5 h-5" />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center space-y-4 sm:space-y-6">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#231A12] leading-tight">
              Ready to master your time?
            </h2>

            <p className="text-sm sm:text-lg md:text-xl text-[#5A4E42] font-medium max-w-2xl mx-auto leading-relaxed">
              Join students who are organizing their academic life with FocusFlow and finally studying with clarity.
            </p>

            <div className="pt-2 sm:pt-4">
              <a
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9E6524] to-[#754415] px-8 sm:px-10 py-3.5 sm:py-4 text-base sm:text-lg font-bold text-white shadow-xl shadow-amber-900/20 hover:from-[#8B561D] hover:to-[#64380E] hover:scale-[1.03] transition-all active:scale-95 min-h-[48px]"
              >
                <span>Start for Free</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Abstract Floating Shapes */}
          <div className="absolute top-1/4 -left-8 w-32 h-32 border border-amber-900/10 rounded-3xl rotate-12 opacity-30 pointer-events-none" />
          <div className="absolute bottom-1/4 -right-8 w-28 h-28 border border-amber-900/10 rounded-full opacity-30 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}