"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/home/HeroSection";
import { DecaShowcaseSection } from "@/components/deca/DecaShowcaseSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { CoreServicesSection } from "@/components/home/CoreServicesSection";
import { InHouseCapabilitiesSection } from "@/components/home/InHouseCapabilitiesSection";
import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ResearchAndDevelopmentBand } from "@/components/home/ResearchAndDevelopmentBand";
import { MissionVisionSection } from "@/components/home/MissionVisionSection";
import { ProcessStepperSection } from "@/components/home/ProcessStepperSection";
import { CustomerReviewsSection } from "@/components/home/CustomerReviewsSection";
import { EngineeringInsightsSection } from "@/components/home/EngineeringInsightsSection";
import { ManufacturingFaqSection } from "@/components/home/ManufacturingFaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

const QuoteModal = dynamic(
  () => import("@/components/forms/QuoteModal").then((m) => m.QuoteModal),
  { ssr: false }
);

export default function HomeClient() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (service?: string) => {
    setQuoteService(service);
    setIsQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-text-primary selection:bg-accent/20 selection:text-accent overflow-x-hidden">
      {/* 1. Main Hero */}
      <HeroSection onOpenQuote={handleOpenQuote} />

      {/* 2. DECA R&D Soft Launch */}
      <DecaShowcaseSection />

      {/* 3. Product Portfolio (Tamizh Tech R&D + TTRC Store) */}
      <ProductsSection />

      {/* 4. Engineering & Manufacturing Capabilities */}
      <CoreServicesSection />
      <InHouseCapabilitiesSection />

      {/* 5. Clients & Collaborations */}
      <ClientLogosSection />

      {/* 6. Industries Served */}
      <IndustriesSection />

      {/* 6. Research & Development */}
      <ResearchAndDevelopmentBand />

      {/* 7. Mission & Vision */}
      <MissionVisionSection />

      {/* 8. Manufacturing Process */}
      <ProcessStepperSection />

      {/* 9. Genuine Case Studies & Customer Trust Indicators */}
      <CustomerReviewsSection />

      {/* 10. Engineering Insights */}
      <EngineeringInsightsSection />

      {/* 11. Direct Answer FAQs (matches visible FAQPage JSON-LD) */}
      <ManufacturingFaqSection />

      {/* 12. Request for Quote */}
      <FinalCtaSection onOpenQuote={() => handleOpenQuote()} />

      {isQuoteOpen && (
        <QuoteModal
          isOpen={isQuoteOpen}
          onClose={() => setIsQuoteOpen(false)}
          defaultService={quoteService}
        />
      )}
    </div>
  );
}
