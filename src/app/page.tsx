import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import CarSimulator from "@/components/CarSimulator";
import AppPreview from "@/components/AppPreview";
import SocialProof from "@/components/SocialProof";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";
import InteractiveGrid from "@/components/InteractiveGrid";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-midnight text-white selection:bg-electric/30 overflow-hidden">
      {/* Dynamic Cursor ambient light */}
      <MouseGlow />

      {/* Interactive grid overlay for background luxury feel */}
      <InteractiveGrid />

      {/* Global Backdrop glows */}
      <div className="absolute top-0 left-1/4 -z-20 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-electric/5 blur-[160px] pointer-events-none" />
      <div className="absolute top-[20%] right-0 -z-20 h-[600px] w-[600px] rounded-full bg-neon-cyan/5 blur-[140px] pointer-events-none" />

      {/* Main navigation */}
      <Navbar />

      {/* Landing sections */}
      <main className="flex flex-col">
        {/* Cinematic landing hero & 3D Customizer */}
        <Hero />

        {/* Dynamic Wipe dirty-to-clean simulator */}
        <CarSimulator />

        {/* Step Timeline */}
        <HowItWorks />

        {/* App Showcase & mock notifications */}
        <AppPreview />

        {/* Carousel testimonials */}
        <SocialProof />

        {/* Conversion Banner */}
        <CTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
