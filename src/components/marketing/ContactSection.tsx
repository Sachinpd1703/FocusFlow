// src/components/marketing/ContactSection.tsx
"use client";

import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAF6F0] py-12 sm:py-20 lg:py-24 text-[#231A12]" id="contact">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(245,234,217,0.7)_0%,rgba(250,246,240,0)_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#231A12] md:text-5xl">
            Get in{" "}
            <span className="rounded-2xl border border-amber-900/10 bg-[#F5EAD9] px-3.5 sm:px-4 py-1 text-[#8C571D]">
              touch
            </span>
          </h2>
          <p className="mx-auto mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg text-[#5A4E42] font-medium leading-relaxed">
            Have questions or feedback? Send us a message and we&apos;ll get back to you promptly.
          </p>
        </div>

        <form className="mx-auto mt-8 sm:mt-12 max-w-3xl space-y-5 sm:space-y-6 rounded-3xl border border-amber-900/10 bg-[#FFFDF9]/90 backdrop-blur-md p-5 sm:p-10 shadow-[0_16px_40px_rgba(120,80,30,0.07)]">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-extrabold text-[#231A12]">
                Your name
              </span>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-amber-900/15 bg-white px-4 py-3 text-base sm:text-sm text-[#231A12] outline-none placeholder:text-[#A49688] focus:border-[#9E6524] focus:ring-1 focus:ring-[#9E6524] min-h-[44px]"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-extrabold text-[#231A12]">
                Email id
              </span>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-amber-900/15 bg-white px-4 py-3 text-base sm:text-sm text-[#231A12] outline-none placeholder:text-[#A49688] focus:border-[#9E6524] focus:ring-1 focus:ring-[#9E6524] min-h-[44px]"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-extrabold text-[#231A12]">
              Message
            </span>
            <textarea
              rows={4}
              placeholder="Enter your message"
              className="w-full resize-none rounded-2xl border border-amber-900/15 bg-white px-4 py-3 text-base sm:text-sm text-[#231A12] outline-none placeholder:text-[#A49688] focus:border-[#9E6524] focus:ring-1 focus:ring-[#9E6524]"
            />
          </label>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9E6524] to-[#754415] px-8 py-3.5 text-base font-bold text-white shadow-md shadow-amber-900/15 hover:from-[#8B561D] hover:to-[#64380E] transition-all cursor-pointer min-h-[48px]"
            >
              <span>Submit</span>
              <ArrowUpRight className="h-5 w-5" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

