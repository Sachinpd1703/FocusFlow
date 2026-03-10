// src/components/marketing/Navbar.tsx

"use client";

import { Menu, X, Zap } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-black/95">
      <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between rounded-2xl border border-[#8b5cf6]/45 bg-[#0b1119]/95 px-4 py-3 backdrop-blur-xl sm:px-6">
          {/* Left - Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#8b5cf6]/20 flex items-center justify-center border border-[#8b5cf6]/45">
              <Zap className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              FocusFlow
            </span>
          </a>

          {/* Center - Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            <a
              href="#features"
              className="text-white/80 font-medium hover:text-white transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-white/80 font-medium hover:text-white transition-colors"
            >
              How it Works
            </a>
            <a
              href="#testimonials"
              className="text-white/80 font-medium hover:text-white transition-colors"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="text-white/80 font-medium hover:text-white transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Right - Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="/api/auth/login"
              className="rounded-xl border border-white/30 px-5 py-2.5 text-white font-medium hover:bg-white/10 transition-colors"
            >
              Login
            </a>
            <a
              href="/api/auth/login"
              className="rounded-xl bg-[#8b5cf6] px-5 py-2.5 text-white font-semibold shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset] hover:bg-[#a78bfa] transition-colors"
            >
              Get started
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 p-2 text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={[
            "overflow-hidden rounded-2xl border border-[#8b5cf6]/45 bg-[#0d1520]/95 backdrop-blur-xl transition-all duration-300 lg:hidden",
            isOpen ? "mt-3 max-h-96 p-4 opacity-100" : "max-h-0 p-0 opacity-0",
          ].join(" ")}
        >
          <div className="flex flex-col gap-1">
            <a href="#features" onClick={closeMenu} className="rounded-lg px-3 py-2 text-white/85 hover:bg-white/10">Features</a>
            <a href="#how-it-works" onClick={closeMenu} className="rounded-lg px-3 py-2 text-white/85 hover:bg-white/10">How it Works</a>
            <a href="#testimonials" onClick={closeMenu} className="rounded-lg px-3 py-2 text-white/85 hover:bg-white/10">Testimonials</a>
            <a href="#contact" onClick={closeMenu} className="rounded-lg px-3 py-2 text-white/85 hover:bg-white/10">Contact</a>
          </div>

          <div className="mt-4 flex gap-3">
            <a
              href="/api/auth/login"
              className="flex-1 rounded-xl border border-white/30 px-4 py-2.5 text-center text-white font-medium hover:bg-white/10 transition-colors"
            >
              Login
            </a>
            <a
              href="/api/auth/login"
              className="flex-1 rounded-xl bg-[#8b5cf6] px-4 py-2.5 text-center text-white font-semibold hover:bg-[#a78bfa] transition-colors"
            >
              Get started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
