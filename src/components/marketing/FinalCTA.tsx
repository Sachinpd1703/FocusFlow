// src/components/marketing/FinalCTA.tsx

import { Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-black py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(139,92,246,0.18)_0%,rgba(0,0,0,0)_75%)]" />
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-4xl border border-[#8b5cf6]/70 bg-gradient-to-br from-[#0b1127] to-[#201b55] p-16 shadow-[0_30px_90px_rgba(139,92,246,0.45)]">

          {/* Glowing orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#8b5cf6] rounded-full blur-[128px] opacity-30" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#8b5cf6] rounded-full blur-[100px] opacity-20" />

          {/* Floating sparkles */}
          <div className="absolute top-8 left-12 text-[#ddd6fe] opacity-60 animate-pulse">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="absolute top-16 right-20 text-[#ddd6fe] opacity-50 animate-pulse [animation-delay:500ms]">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="absolute bottom-12 left-24 text-[#ddd6fe] opacity-60 animate-pulse [animation-delay:1000ms]">
            <Sparkles className="w-7 h-7" />
          </div>
          <div className="absolute bottom-20 right-16 text-[#ddd6fe] opacity-50 animate-pulse [animation-delay:1500ms]">
            <Sparkles className="w-5 h-5" />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center space-y-6">
            <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
              Ready to master your time ?
            </h2>

            <p className="text-lg text-slate-300 max-w-2xl mx-auto md:text-xl">
              Join students who are organizing their academic life with
              FocusFlow and finally studying with clarity.
            </p>

            <div className="pt-4">
              <button className="rounded-xl bg-[#8b5cf6] px-12 py-4 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#a78bfa] hover:shadow-2xl">
                Start for Free
              </button>
            </div>
          </div>

          {/* Abstract shapes */}
          <div className="absolute top-1/4 -left-8 w-32 h-32 border-2 border-[#8b5cf6]/30 rounded-3xl rotate-12 opacity-40" />
          <div className="absolute bottom-1/4 -right-8 w-28 h-28 border-2 border-[#8b5cf6]/30 rounded-full opacity-30" />
          <div className="absolute top-1/3 right-1/4 w-20 h-20 border-2 border-[#8b5cf6]/20 rounded-2xl -rotate-45 opacity-25" />
        </div>
      </div>
    </section>
  );
}