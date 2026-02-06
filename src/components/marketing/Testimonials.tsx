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
    <section className="bg-[#F8FAFC] py-20" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-slate-900">
            Loved by Students at Top Universities.
          </h2>
        </div>

        {/* Horizontal Scroll */}
        <div className="overflow-x-auto pb-8 scrollbar-hide">
          <div className="flex gap-6 min-w-max">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="w-[380px] bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow"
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
                <p className="text-slate-700 mb-6 leading-relaxed">
                  “{t.quote}”
                </p>

                {/* User */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${t.gradient} rounded-full flex items-center justify-center text-white font-bold`}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      {t.name}
                    </p>
                    <p className="text-sm text-slate-500">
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