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


export default function MarketingPage() {
  return (
    <>
      <Navbar />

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
