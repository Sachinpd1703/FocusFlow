// src/components/marketing/Testimonials.tsx

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sachin",
    role: "CS Student",
    quote:
      "This app literally saved my semester! The AI scheduling is magic. I went from overwhelmed to organized in minutes.",
    gradient: "from-purple-400 to-pink-400",
    initial: "R",
  },
  {
    name: "Sunidhi",
    role: "MBA Candidate",
    quote:
      "I've tried every productivity app out there. FocusFlow is the only one that actually understands how students think and work.",
    gradient: "from-blue-400 to-cyan-400",
    initial: "S",
  },
  {
    name: "Sushma",
    role: "Pre-Med Student",
    quote:
      "Finally got my GPA up to 3.8! The deep focus mode blocks all distractions. Game changer for ADHD students like me.",
    gradient: "from-green-400 to-emerald-400",
    initial: "M",
  },
  {
    name: "Aditya",
    role: "Engineering Major",
    quote:
      "The analytics feature helped me realize I was wasting time on low-priority tasks. Now I study smarter, not harder!",
    gradient: "from-orange-400 to-red-400",
    initial: "L",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-black py-24" id="testimonials">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(62%_100%_at_50%_0%,rgba(139,92,246,0.2)_0%,rgba(0,0,0,0)_72%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(78%_120%_at_50%_100%,rgba(139,92,246,0.15)_0%,rgba(0,0,0,0)_75%)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex rounded-full border border-[#8b5cf6]/60 bg-[#8b5cf6]/20 px-7 py-2 text-sm font-semibold text-[#ddd6fe] md:text-base">
            Testimonials
          </span>
          <h2 className="mt-6 text-3xl font-black tracking-tight text-white md:text-5xl">
            Loved by Students at Top Universities.
          </h2>
          <p className="mt-4 text-sm text-white/70 md:text-lg">
            Real stories from students who turned stress into structure.
          </p>
        </div>

        {/* Horizontal Scroll */}
        <div className="overflow-x-auto pb-8 scrollbar-hide">
          <div className="flex gap-6 min-w-max">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="w-85 rounded-3xl border border-[#8b5cf6]/70 bg-[#030a25] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#8b5cf6]/90 hover:shadow-[0_16px_50px_rgba(139,92,246,0.35)]"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="mb-6 leading-relaxed text-white/75">
                  “{t.quote}”
                </p>

                {/* User */}
                <div className="flex items-center gap-3">
                  <div
                    className={`h-12 w-12 bg-linear-to-br ${t.gradient} rounded-full flex items-center justify-center text-white font-bold`}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      {t.name}
                    </p>
                    <p className="text-sm text-white/60">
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