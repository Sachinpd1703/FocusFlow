// src/app/(marketing)/page.tsx

import Navbar from "@/components/marketing/Navbar";
import Hero from "@/components/marketing/Hero";
import TrustedBy from "@/components/marketing/TrustedBy";

export default function MarketingPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32">
        <Hero />
        <TrustedBy />
      </main>
    </>
  );
}
