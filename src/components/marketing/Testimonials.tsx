// src/components/marketing/Testimonials.tsx
"use client";

import { Star, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "Sachin",
    role: "CS Student",
    quote:
      "This app literally saved my semester! The AI scheduling is magic. I went from overwhelmed to organized in minutes.",
    gradient: "from-[#D99A43] to-[#8C5217]",
    initial: "S",
  },
  {
    name: "Sunidhi",
    role: "MBA Candidate",
    quote:
      "I've tried every productivity app out there. FocusFlow is the only one that actually understands how students think and work.",
    gradient: "from-[#C07E2B] to-[#754415]",
    initial: "S",
  },
  {
    name: "Sushma",
    role: "Pre-Med Student",
    quote:
      "Finally got my GPA up to 3.8! The deep focus mode blocks all distractions. Game changer for ADHD students like me.",
    gradient: "from-[#E5A54B] to-[#9E6524]",
    initial: "S",
  },
  {
    name: "Aditya",
    role: "Engineering Major",
    quote:
      "The analytics feature helped me realize I was wasting time on low-priority tasks. Now I study smarter, not harder!",
    gradient: "from-[#B67B2F] to-[#64380E]",
    initial: "A",
  },
];

const STAR_RATING = [0, 1, 2, 3, 4];

// Duplicate list to achieve continuous infinite marquee loop
const infiniteTestimonials = [...testimonials, ...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#FAF6F0] py-12 sm:py-20 lg:py-24 text-[#231A12]" id="testimonials">
      {/* Background Soft Glows */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(62%_100%_at_50%_0%,rgba(245,234,217,0.7)_0%,rgba(250,246,240,0)_72%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(78%_120%_at_50%_100%,rgba(245,234,217,0.5)_0%,rgba(250,246,240,0)_75%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-900/10 bg-[#F5EAD9]/80 px-6 py-2 text-xs sm:text-sm font-bold text-[#8C571D] shadow-xs backdrop-blur-xs">
            <Sparkles className="w-4 h-4 text-[#C07E2B]" />
            <span>Testimonials</span>
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#231A12]">
            Loved by Students at Top Universities.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A4E42] font-medium leading-relaxed">
            Real stories from students who turned stress into structure.
          </p>
        </div>

        {/* Infinite Loop Marquee Container */}
        <div className="relative overflow-hidden py-4">
          {/* Left Fade Gradient */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#FAF6F0] via-[#FAF6F0]/80 to-transparent z-10 pointer-events-none" />
          
          {/* Right Fade Gradient */}
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#FAF6F0] via-[#FAF6F0]/80 to-transparent z-10 pointer-events-none" />

          {/* Marquee Track */}
          <div className="animate-marquee flex gap-4 sm:gap-6 w-max">
            {infiniteTestimonials.map((t, idx) => (
              <div
                key={`${t.name}-${idx}`}
                className="w-[280px] sm:w-80 md:w-96 rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/90 backdrop-blur-md p-6 sm:p-8 shadow-[0_16px_40px_rgba(120,80,30,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl shrink-0 cursor-pointer"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4 sm:mb-5">
                  {STAR_RATING.map((i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 sm:w-5 sm:h-5 fill-[#E5A54B] text-[#E5A54B]"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="mb-5 sm:mb-6 leading-relaxed text-[#5A4E42] text-xs sm:text-sm font-medium">
                  “{t.quote}”
                </p>

                {/* User */}
                <div className="flex items-center gap-3.5 pt-2 border-t border-amber-900/10">
                  <div
                    className={`h-10 w-10 sm:h-11 sm:w-11 bg-gradient-to-br ${t.gradient} rounded-full flex items-center justify-center text-white font-black shadow-xs text-sm sm:text-base`}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-extrabold text-[#231A12] text-xs sm:text-sm">
                      {t.name}
                    </p>
                    <p className="text-[11px] sm:text-xs font-bold text-[#8C571D]">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
