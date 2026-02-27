// src/components/marketing/Hero.tsx
"use client";
import { Sparkles, ArrowRight, Play, Check } from "lucide-react";

export default function Hero() {
  return (
    <section
      // ✅ Tailwind arbitrary value se direct public folder ka path add kiya
      className="relative flex items-center justify-center mt-20 bg-cover bg-center bg-no-repeat bg-[url('/hero-image.jpg')]"
    >
      {/* Background Overlay */}
      {/* <div className="absolute inset-0 bg-slate-50/80"></div> */}

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-6 py-12">
        {/* Left Column - Copy & CTAs */}
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-purple-200 rounded-full shadow-sm">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-slate-700">
              AI-Powered Study Planner
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-6xl font-extrabold leading-tight text-slate-900">
            You have tasks. <br />
            We create the{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Flow
            </span>
            .
          </h1>

          {/* Subtext */}
          <p className="text-xl text-slate-800 font-medium leading-relaxed max-w-xl">
            FocusFlow helps students turn messy to-do lists and syllabi into
            clear, actionable study plans — powered by AI and designed for
            focus.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => {
                window.location.href = "/api/auth/login";
              }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </button>

            <button 
              onClick={() => {
                alert("Demo video coming soon!");
              }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-600 font-semibold rounded-full border-2 border-purple-600 hover:bg-purple-50 transition-all"
            >
              <Play className="w-5 h-5 fill-purple-600" />
              Watch Demo
            </button>
          </div>
        </div>

        {/* x */}
      </div>
    </section>
  );
}
