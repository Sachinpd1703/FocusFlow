// src/components/marketing/Footer.tsx

import { Zap, Twitter, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#8b5cf6]/60 bg-black">
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(139,92,246,0.18)_0%,rgba(0,0,0,0)_75%)]" />
        {/* Top Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-[#8b5cf6] to-[#c4b5fd] rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-white">
                FocusFlow
              </span>
            </div>

            <p className="text-white/65">
              AI Productivity for Students.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="#twitter"
                aria-label="Twitter"
                className="w-10 h-10 bg-[#101a3a] rounded-full flex items-center justify-center text-white/80 hover:bg-[#182552] hover:text-[#ddd6fe] transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#github"
                aria-label="GitHub"
                className="w-10 h-10 bg-[#101a3a] rounded-full flex items-center justify-center text-white/80 hover:bg-[#182552] hover:text-[#ddd6fe] transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-[#101a3a] rounded-full flex items-center justify-center text-white/80 hover:bg-[#182552] hover:text-[#ddd6fe] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-white mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#features" className="text-white/65 hover:text-[#ddd6fe] transition-colors">
                  Features
                </a>
              </li>

              <li>
                <a href="/api/auth/login" className="text-white/65 hover:text-[#ddd6fe] transition-colors">
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-white/65 hover:text-[#ddd6fe] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#blog" className="text-white/65 hover:text-[#ddd6fe] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/65 hover:text-[#ddd6fe] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#privacy" className="text-white/65 hover:text-[#ddd6fe] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-white/65 hover:text-[#ddd6fe] transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#8b5cf6]/60 pt-8 text-center text-white/55">
          <p>
            © {new Date().getFullYear()} FocusFlow. Built with ❤️ for students.
          </p>
        </div>
      </div>
    </footer>
  );
}