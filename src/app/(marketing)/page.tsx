// src/app/(marketing)/page.tsx

import Navbar from "@/components/marketing/Navbar";
import Hero from "@/components/marketing/Hero";
import TrustedBy from "@/components/marketing/TrustedBy";
import Features from "@/components/marketing/Features";
import HowItWorks from "@/components/marketing/HowItWorks";
import Testimonials from "@/components/marketing/Testimonials";
import FinalCTA from "@/components/marketing/FinalCTA";
import ContactSection from "@/components/marketing/ContactSection";
import Footer from "@/components/marketing/Footer";
import { getUser } from "@/lib/auth/getUser";

export const dynamic = "force-dynamic";

export default async function MarketingPage() {
  const user = await getUser();
  const isAuthenticated = !!user;
  return (
    <>
      <Navbar isAuthenticated={isAuthenticated} />

      <main >
        {/* Hero & Trust */}
        <Hero />
        {/* <TrustedBy /> */}

        {/* Product */}
        <Features />
        <HowItWorks />

        {/* Social Proof */}
        <Testimonials />

        {/* Conversion */}
        <FinalCTA />

        {/* Contact */}
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
