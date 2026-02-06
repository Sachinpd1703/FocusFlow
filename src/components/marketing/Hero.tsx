// src/components/marketing/Hero.tsx

import {
  Sparkles,
  ArrowRight,
  Play,
  Check,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="flex items-center justify-center mt-20">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-6">
        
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
          <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
            FocusFlow helps students turn messy to-do lists and syllabi
            into clear, actionable study plans — powered by AI and
            designed for focus.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </button>

            <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-600 font-semibold rounded-full border-2 border-purple-600 hover:bg-purple-50 transition-all">
              <Play className="w-5 h-5 fill-purple-600" />
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right Column - Visual Card */}
        <div className="relative flex items-center justify-center">
          
          {/* Gradient Blobs */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-[120px] opacity-30 -top-12 -left-12" />
            <div className="absolute w-80 h-80 bg-pink-500 rounded-full blur-[100px] opacity-25 top-24 right-0" />
            <div className="absolute w-72 h-72 bg-yellow-300 rounded-full blur-[90px] opacity-20 bottom-0 left-12" />
          </div>

          {/* Glassmorphism Card */}
          <div
            className="relative z-10 w-full max-w-md p-8 bg-white/60 backdrop-blur-xl border border-white/50 rounded-3xl shadow-2xl"
            style={{ transform: "rotate(-3deg)" }}
          >
            {/* Card Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-800">
                Today&apos;s Progress
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-slate-600">
                  Focus Mode
                </span>
                <div className="relative w-12 h-6 bg-green-500 rounded-full shadow-inner">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
                </div>
              </div>
            </div>

            {/* Task List */}
            <div className="space-y-4">
              {[
                "Calculus Module 3",
                "Physics Chapter 5 Review",
                "Spanish Vocabulary Set 12",
              ].map((task) => (
                <div
                  key={task}
                  className="flex items-start gap-3 p-4 bg-white/80 rounded-xl shadow-sm"
                >
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800">
                      {task}
                    </p>
                    <p className="text-sm text-slate-500">Done</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-6 pt-6 border-t border-slate-200/50 flex justify-between">
              <div>
                <p className="text-2xl font-bold text-slate-900">3/3</p>
                <p className="text-sm text-slate-600">
                  Tasks Completed
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">
                  100%
                </p>
                <p className="text-sm text-slate-600">
                  Daily Goal
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}