// src/components/marketing/Footer.tsx
"use client";

import { Zap, Twitter, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-amber-900/10 bg-[#F5EAD9]/50 text-[#231A12]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(245,234,217,0.7)_0%,rgba(250,246,240,0)_75%)]" />

        {/* Top Grid */}
        <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-10 sm:mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-[#D99A43] to-[#8C5217] rounded-xl flex items-center justify-center shadow-xs">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-extrabold text-[#231A12] tracking-tight">
                FocusFlow
              </span>
            </div>

            <p className="text-sm font-medium text-[#5A4E42] max-w-sm">
              AI Productivity for Students. Designed for focus and clarity.
            </p>

            <div className="flex items-center gap-3 pt-1 sm:pt-2">
              <a
                href="#twitter"
                aria-label="Twitter"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5A4E42] border border-amber-900/10 shadow-xs hover:bg-[#F5EAD9] hover:text-[#8C571D] active:scale-95 transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#github"
                aria-label="GitHub"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5A4E42] border border-amber-900/10 shadow-xs hover:bg-[#F5EAD9] hover:text-[#8C571D] active:scale-95 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5A4E42] border border-amber-900/10 shadow-xs hover:bg-[#F5EAD9] hover:text-[#8C571D] active:scale-95 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="col-span-1">
            <h4 className="font-extrabold text-[#231A12] mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-2.5 sm:space-y-3 text-sm font-semibold">
              <li>
                <a href="#features" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors py-1 inline-block">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors py-1 inline-block">
                  How it Works
                </a>
              </li>
              <li>
                <a href="/login" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors py-1 inline-block">
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-1">
            <h4 className="font-extrabold text-[#231A12] mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2.5 sm:space-y-3 text-sm font-semibold">
              <li>
                <a href="#about" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors py-1 inline-block">
                  About Us
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors py-1 inline-block">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors py-1 inline-block">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-extrabold text-[#231A12] mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">
              Legal
            </h4>
            <ul className="flex flex-row lg:flex-col gap-4 sm:gap-6 lg:gap-3 text-sm font-semibold">
              <li>
                <a href="#privacy" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors py-1 inline-block">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors py-1 inline-block">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-900/10 pt-6 sm:pt-8 text-center text-xs font-semibold text-[#8C7D6F]">
          <p>
            © {new Date().getFullYear()} FocusFlow. Built for students with focus.
          </p>
        </div>
      </div>
    </footer>
  );
}

