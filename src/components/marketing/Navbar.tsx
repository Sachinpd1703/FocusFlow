// src/components/marketing/Navbar.tsx

"use client";

import { Menu, X, Zap, ArrowRight } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  isAuthenticated?: boolean;
}

export default function Navbar({ isAuthenticated = false }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 left-0 right-0 z-50 pt-4 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <nav className="flex items-center justify-between rounded-2xl border border-amber-900/10 bg-[#FAF6F0]/85 backdrop-blur-md px-5 py-3 shadow-[0_8px_30px_rgba(100,70,30,0.06)] transition-all">
          {/* Left - Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D99A43] to-[#8C5217] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-xl font-extrabold text-[#241C14] tracking-tight">
              FocusFlow
            </span>
          </a>

          {/* Center - Navigation Links */}
          <div className="hidden md:flex items-center gap-7">
            <a
              href="#features"
              className="text-sm font-semibold text-[#574C40] hover:text-[#241C14] transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-semibold text-[#574C40] hover:text-[#241C14] transition-colors"
            >
              How it Works
            </a>
            <a
              href="#testimonials"
              className="text-sm font-semibold text-[#574C40] hover:text-[#241C14] transition-colors"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="text-sm font-semibold text-[#574C40] hover:text-[#241C14] transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Right - Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={isAuthenticated ? "/dashboard" : "/login"}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9E6524] to-[#754415] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-amber-900/15 hover:from-[#8B561D] hover:to-[#64380E] hover:shadow-lg transition-all active:scale-95"
            >
              <span>{isAuthenticated ? "Dashboard" : "Get started"}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-amber-900/10 bg-amber-900/5 p-2 text-[#241C14] hover:bg-amber-900/10 active:scale-95 transition-all md:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile dropdown */}
        <div
          className={[
            "overflow-hidden rounded-2xl border border-amber-900/10 bg-[#FAF6F0]/95 backdrop-blur-md shadow-xl transition-all duration-300 md:hidden",
            isOpen ? "mt-2 max-h-96 p-4 opacity-100" : "max-h-0 p-0 opacity-0 pointer-events-none",
          ].join(" ")}
        >
          <div className="flex flex-col gap-1.5">
            <a href="#features" onClick={closeMenu} className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3D3228] hover:bg-amber-900/5 active:bg-amber-900/10 transition-colors">Features</a>
            <a href="#how-it-works" onClick={closeMenu} className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3D3228] hover:bg-amber-900/5 active:bg-amber-900/10 transition-colors">How it Works</a>
            <a href="#testimonials" onClick={closeMenu} className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3D3228] hover:bg-amber-900/5 active:bg-amber-900/10 transition-colors">Testimonials</a>
            <a href="#contact" onClick={closeMenu} className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3D3228] hover:bg-amber-900/5 active:bg-amber-900/10 transition-colors">Contact</a>
          </div>

          <div className="mt-4 flex gap-3 pt-2 border-t border-amber-900/10">
            <a
              href={isAuthenticated ? "/dashboard" : "/login"}
              className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9E6524] to-[#754415] px-4 py-3 text-center text-sm font-bold text-white shadow-md hover:from-[#8B561D] hover:to-[#64380E] active:scale-[0.98] transition-all"
            >
              <span>{isAuthenticated ? "Dashboard" : "Get started"}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
