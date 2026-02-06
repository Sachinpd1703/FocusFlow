// src/components/marketing/FinalCTA.tsx

import { Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-[#F8FAFC] py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div
          className="relative overflow-hidden rounded-[32px] p-16 shadow-2xl"
          style={{
            background: "linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)",
          }}
        >
          {/* Noise texture */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
              backgroundSize: "200px 200px",
            }}
          />

          {/* Glowing orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-[128px] opacity-30" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-pink-500 rounded-full blur-[100px] opacity-20" />

          {/* Floating sparkles */}
          <div className="absolute top-8 left-12 text-yellow-300 opacity-60 animate-pulse">
            <Sparkles className="w-8 h-8" />
          </div>
          <div
            className="absolute top-16 right-20 text-pink-300 opacity-50 animate-pulse"
            style={{ animationDelay: "0.5s" }}
          >
            <Sparkles className="w-6 h-6" />
          </div>
          <div
            className="absolute bottom-12 left-24 text-purple-300 opacity-60 animate-pulse"
            style={{ animationDelay: "1s" }}
          >
            <Sparkles className="w-7 h-7" />
          </div>
          <div
            className="absolute bottom-20 right-16 text-blue-300 opacity-50 animate-pulse"
            style={{ animationDelay: "1.5s" }}
          >
            <Sparkles className="w-5 h-5" />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center space-y-6">
            <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
              Ready to master your time?
            </h2>

            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Join students who are organizing their academic life with
              FocusFlow — and finally studying with clarity.
            </p>

            <div className="pt-4">
              <button className="px-12 py-5 bg-white text-black text-lg font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Start for Free
              </button>
            </div>
          </div>

          {/* Abstract shapes */}
          <div className="absolute top-1/4 -left-8 w-32 h-32 border-2 border-purple-400/30 rounded-3xl rotate-12 opacity-40" />
          <div className="absolute bottom-1/4 -right-8 w-28 h-28 border-2 border-pink-400/30 rounded-full opacity-30" />
          <div className="absolute top-1/3 right-1/4 w-20 h-20 border-2 border-blue-400/20 rounded-2xl -rotate-45 opacity-25" />
        </div>
      </div>
    </section>
  );
}