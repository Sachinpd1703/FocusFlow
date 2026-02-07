// src/components/marketing/Footer.tsx

import { Zap, Twitter, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Noise texture */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
              backgroundSize: "200px 200px",
            }}
          />
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-slate-800">
                FocusFlow
              </span>
            </div>

            <p className="text-slate-600">
              AI Productivity for Students.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="#twitter"
                aria-label="Twitter"
                className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center hover:bg-purple-100 hover:text-purple-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#github"
                aria-label="GitHub"
                className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center hover:bg-purple-100 hover:text-purple-600 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center hover:bg-purple-100 hover:text-purple-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-slate-900 mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#features" className="text-slate-600 hover:text-purple-600 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-slate-600 hover:text-purple-600 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#login" className="text-slate-600 hover:text-purple-600 transition-colors">
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-slate-900 mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-slate-600 hover:text-purple-600 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#blog" className="text-slate-600 hover:text-purple-600 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-600 hover:text-purple-600 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-slate-900 mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#privacy" className="text-slate-600 hover:text-purple-600 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-slate-600 hover:text-purple-600 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-8 text-center text-slate-600">
          <p>
            © {new Date().getFullYear()} FocusFlow. Built with ❤️ for students.
          </p>
        </div>
      </div>
    </footer>
  );
}