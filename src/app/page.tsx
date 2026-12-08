"use client";

import React, { useState } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { ClimaxShowcaseStrip } from "@/components/ClimaxShowcaseStrip";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedCourseSection } from "@/components/FeaturedCourseSection";
import { PricingSection } from "@/components/PricingSection";
import { CategoriesSection } from "@/components/CategoriesSection";
import { AboutBenefitsSection } from "@/components/AboutBenefitsSection";
import { StudentProjectsSection } from "@/components/StudentProjectsSection";
import { VideoShowcaseSection } from "@/components/VideoShowcaseSection";
import { WebsiteShowcaseSection } from "@/components/WebsiteShowcaseSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { LoginModal, EnrollModal, PolicyModal } from "@/components/Modals";

export default function HomePage() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState("Professional");
  const [activePolicy, setActivePolicy] = useState<"privacy" | "terms" | null>(
    null
  );

  const handleOpenEnroll = (tierName = "Professional") => {
    setSelectedTier(tierName);
    setEnrollOpen(true);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#111827]">
        <Navbar onOpenLogin={() => setLoginOpen(true)} />
        <ClimaxShowcaseStrip />

        <main className="flex-1">
          <HeroSection onJoinNow={() => handleOpenEnroll("Professional")} />
          <FeaturedCourseSection onEnroll={handleOpenEnroll} />
          <PricingSection onEnroll={handleOpenEnroll} />
          <CategoriesSection />
          <AboutBenefitsSection />
          <StudentProjectsSection />
          <VideoShowcaseSection />
          <WebsiteShowcaseSection />
          <TestimonialsSection />
          <FaqSection />
          <ContactSection />
        </main>

        <Footer onOpenPolicy={(policy) => setActivePolicy(policy)} />

        <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
        <EnrollModal
          key={selectedTier}
          open={enrollOpen}
          selectedTier={selectedTier}
          onClose={() => setEnrollOpen(false)}
        />
        <PolicyModal
          policy={activePolicy}
          onClose={() => setActivePolicy(null)}
        />
      </div>
    </LanguageProvider>
  );
}
