// src/components/marketing/Footer.tsx

import { Zap, Twitter, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-amber-900/10 bg-[#F5EAD9]/50 text-[#231A12]">
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(245,234,217,0.7)_0%,rgba(250,246,240,0)_75%)]" />

        {/* Top Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-[#D99A43] to-[#8C5217] rounded-xl flex items-center justify-center shadow-xs">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-extrabold text-[#231A12] tracking-tight">
                FocusFlow
              </span>
            </div>

            <p className="text-sm font-medium text-[#5A4E42]">
              AI Productivity for Students. Designed for focus and clarity.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="#twitter"
                aria-label="Twitter"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5A4E42] border border-amber-900/10 shadow-xs hover:bg-[#F5EAD9] hover:text-[#8C571D] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#github"
                aria-label="GitHub"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5A4E42] border border-amber-900/10 shadow-xs hover:bg-[#F5EAD9] hover:text-[#8C571D] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5A4E42] border border-amber-900/10 shadow-xs hover:bg-[#F5EAD9] hover:text-[#8C571D] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-extrabold text-[#231A12] mb-4 text-sm uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li>
                <a href="#features" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors">
                  How it Works
                </a>
              </li>
              <li>
                <a href="/login" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors">
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-extrabold text-[#231A12] mb-4 text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li>
                <a href="#about" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-extrabold text-[#231A12] mb-4 text-sm uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li>
                <a href="#privacy" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-[#5A4E42] hover:text-[#8C571D] transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-900/10 pt-8 text-center text-xs font-semibold text-[#8C7D6F]">
          <p>
            © {new Date().getFullYear()} FocusFlow. Built for students with focus.
          </p>
        </div>
      </div>
    </footer>
  );
}

