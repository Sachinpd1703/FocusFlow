// src/components/marketing/Hero.tsx
"use client";
import { ArrowRight, Play, Check } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-black pt-20 text-white"
    >
      <div className="relative z-10 mx-auto flex min-h-[80vh] w-full max-w-5xl flex-col items-center px-6 pb-20 pt-8 text-center">
        
        {/* NEW Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/15 px-4 py-2 text-sm font-semibold text-[#c4b5fd] mb-8">
          <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-[#8b5cf6]">
            <span className="absolute inset-0 animate-pulse rounded-full bg-[#8b5cf6]"></span>
          </span>
          AI powered study planner-
        </div>

        {/* Main Heading with Highlighted Part */}
        <h1 className="max-w-4xl text-5xl font-black leading-[1.15] tracking-tight sm:text-6xl md:text-7xl">
          You have tasks.
We create the{" "}
          <span className="relative inline-block rounded-3xl bg-[#8b5cf6] px-6 py-2 text-white">
            FLOw
          </span>
          .
        </h1>

        {/* Subheading */}
        <p className="mt-8 max-w-2xl text-lg text-white/75 md:text-xl">
          FocusFlow helps students turn messy to-do lists and syllabi into clear, actionable study plans — powered by AI and designed for focus.
        </p>

        {/* CTA Buttons */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/api/auth/login"
            className="inline-flex items-center gap-2 rounded-full bg-[#8b5cf6] px-8 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-[#a78bfa]"
          >
            Get started
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full border border-white/30 px-8 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Play className="h-4 w-4 fill-white" />
            Watch demo
          </a>
        </div>

        {/* Feature Checkmarks */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-3">
            <Check className="h-5 w-5 text-[#8b5cf6]" />
            <span className="text-white/80">No credit card</span>
          </div>
          <div className="flex items-center gap-3">
            <Check className="h-5 w-5 text-[#8b5cf6]" />
            <span className="text-white/80">free trial</span>
          </div>
          <div className="flex items-center gap-3">
            <Check className="h-5 w-5 text-[#8b5cf6]" />
            <span className="text-white/80">Setup in 10 minutes</span>
          </div>
        </div>

      </div>
    </section>
  );
}
