"use client";

import React, { useState } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { CoreServicesSection } from "@/components/home/CoreServicesSection";
import { InHouseCapabilitiesSection } from "@/components/home/InHouseCapabilitiesSection";
import { ProcessStepperSection } from "@/components/home/ProcessStepperSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { MissionVisionSection } from "@/components/home/MissionVisionSection";
import { StatsSection } from "@/components/home/StatsSection";
import { RoboticsClubSection } from "@/components/home/RoboticsClubSection";
import { CustomerReviewsSection } from "@/components/home/CustomerReviewsSection";
import { ManufacturingFaqSection } from "@/components/home/ManufacturingFaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { QuoteModal } from "@/components/forms/QuoteModal";

export default function HomeClient() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (service?: string) => {
    setQuoteService(service);
    setIsQuoteOpen(true);
  };

  return (
    <main className="min-h-screen bg-white text-text-primary selection:bg-accent/20 selection:text-accent overflow-x-hidden">
      {/* 1. Hero Section */}
      <HeroSection onOpenQuote={handleOpenQuote} />

      {/* 2. Core Manufacturing Services (PCB, 3D Printing, Laser Cutting) */}
      <CoreServicesSection />

      {/* 3. In-House Capabilities (Equipment & Engineering Disciplines) */}
      <InHouseCapabilitiesSection />

      {/* 4. Prototype-to-Production Stepper */}
      <ProcessStepperSection />

      {/* 5. Official TTRC.STORE Band */}
      <ProductsSection />

      {/* 6. Industries We Serve */}
      <IndustriesSection />

      {/* 7. The TamizhTech Advantage / Why Choose Us */}
      <WhyChooseUsSection />

      {/* 8. Mission & Vision */}
      <MissionVisionSection />

      {/* 9. Impact & Manufacturing Metrics */}
      <StatsSection />

      {/* 10. Tamizh Robotics Club (Community Band) */}
      <RoboticsClubSection />

      {/* 11. Verified Customer Testimonials */}
      <CustomerReviewsSection />

      {/* 12. Manufacturing FAQs */}
      <ManufacturingFaqSection />

      {/* 13. Final Manufacturing Quote CTA */}
      <FinalCtaSection onOpenQuote={() => handleOpenQuote()} />

      {/* Quote Modal for Manufacturing Enquiries */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        defaultService={quoteService}
      />
    </main>
  );
}
