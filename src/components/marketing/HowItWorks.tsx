// src/components/marketing/HowItWorks.tsx

import { Keyboard, Brain, CalendarCheck, ChevronRight } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="bg-white py-20" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-extrabold text-slate-900">
            From Chaos to Clarity in 3 Steps.
          </h2>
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
                  <stop offset="0%" stopColor="#9333ea" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <path
                d="M 0 50 Q 25 20, 50 50 T 100 50"
                stroke="url(#lineGradient)"
                strokeWidth="0.5"
                fill="none"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Arrows */}
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">
              <ChevronRight className="w-6 h-6 text-purple-500" strokeWidth={3} />
            </div>
            <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2">
              <ChevronRight className="w-6 h-6 text-pink-500" strokeWidth={3} />
            </div>
          </div>

          {/* Step 1 */}
          <div className="text-center relative z-10">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <Keyboard className="w-12 h-12 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="inline-flex items-center justify-center w-8 h-8 bg-purple-100 text-purple-600 rounded-full font-bold mb-4">
              1
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Dump Your Tasks
            </h3>
            <p className="text-slate-600 max-w-xs mx-auto">
              Just type your syllabus or to-do list in natural language.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center relative z-10">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <Brain className="w-12 h-12 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="inline-flex items-center justify-center w-8 h-8 bg-purple-100 text-purple-600 rounded-full font-bold mb-4">
              2
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              AI Processing
            </h3>
            <p className="text-slate-600 max-w-xs mx-auto">
              Our engine analyzes deadlines, difficulty, and your energy levels.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center relative z-10">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <CalendarCheck className="w-12 h-12 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="inline-flex items-center justify-center w-8 h-8 bg-purple-100 text-purple-600 rounded-full font-bold mb-4">
              3
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Get Your Flow
            </h3>
            <p className="text-slate-600 max-w-xs mx-auto">
              Receive a perfectly balanced study schedule instantly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
