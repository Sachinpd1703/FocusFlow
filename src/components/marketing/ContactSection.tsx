import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden bg-black py-24" id="contact">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(139,92,246,0.22)_0%,rgba(0,0,0,0)_75%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
            Get in <span className="rounded-xl bg-[#8b5cf6] px-3 py-1">touch</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base text-white/70 md:text-xl">
            A visual collection of our most recent works - each piece crafted with
            intention, emotion, and style.
          </p>
        </div>

        <form className="mx-auto mt-12 max-w-4xl space-y-5 rounded-3xl border border-[#8b5cf6]/35 bg-[#070911] p-5 md:p-7">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-3 block text-xl font-semibold text-white md:text-2xl">
                Your name
              </span>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-[#8b5cf6]/35 bg-black/70 px-4 py-3.5 text-base text-white outline-none placeholder:text-white/35 focus:border-[#8b5cf6]"
              />
            </label>

            <label className="block">
              <span className="mb-3 block text-xl font-semibold text-white md:text-2xl">
                Email id
              </span>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-[#8b5cf6]/35 bg-black/70 px-4 py-3.5 text-base text-white outline-none placeholder:text-white/35 focus:border-[#8b5cf6]"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-3 block text-xl font-semibold text-white md:text-2xl">
              Message
            </span>
            <textarea
              rows={6}
              placeholder="Enter your message"
              className="w-full resize-none rounded-2xl border border-[#8b5cf6]/35 bg-black/70 px-4 py-3.5 text-base text-white outline-none placeholder:text-white/35 focus:border-[#8b5cf6]"
            />
          </label>

          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-3 rounded-full bg-[#8b5cf6] px-9 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-[#a78bfa]"
            >
              Submit
              <ArrowUpRight className="h-5 w-5" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
