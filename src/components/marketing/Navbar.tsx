// src/components/marketing/Navbar.tsx

import { Zap } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-2 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-6">
      <div className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-[20px] border border-slate-200/50 rounded-[100px] shadow-lg">
        
        {/* Left - Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" fill="white" />
          </div>
          <span className="text-xl font-bold text-slate-800">
            FocusFlow
          </span>
        </div>

        {/* Center - Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-slate-600 font-medium hover:text-slate-900 transition-colors"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-slate-600 font-medium hover:text-slate-900 transition-colors"
          >
            How it Works
          </a>
          <a
            href="#testimonials"
            className="text-slate-600 font-medium hover:text-slate-900 transition-colors"
          >
            Testimonials
          </a>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-4">
          <a
            href="#login"
            className="text-slate-600 font-medium hover:text-slate-900 transition-colors"
          >
            Log In
          </a>
          <button className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-all hover:scale-105">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
