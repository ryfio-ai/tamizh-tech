"use client";

import React from "react";
import { ShoppingBag, ArrowRight, ExternalLink } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { trackMarketingEvent } from "@/lib/analytics";

export function ProductsSection() {
  const storeUrl = "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=home_store_band";

  return (
    <section className="py-16 bg-white border-t border-border/40 relative overflow-hidden" id="products">
      <div className="container px-6 max-w-6xl mx-auto relative z-10">
        <AnimatedSection>
          <div className="rounded-3xl bg-gradient-to-br from-[#002B66] via-[#0A1F44] to-[#0F1115] p-8 sm:p-12 text-white relative overflow-hidden shadow-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

            {/* Left Content */}
            <div className="max-w-2xl text-center md:text-left relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-mono uppercase tracking-wider mb-4">
                <ShoppingBag className="w-3.5 h-3.5 text-accent" />
                <span>OFFICIAL E-COMMERCE STORE</span>
              </div>

              <h2 style={{ color: "#FFFFFF" }} className="text-3xl sm:text-4xl font-black font-heading tracking-tight mb-3">
                Want to buy our products?
              </h2>

              <p style={{ color: "#E2E8F0" }} className="text-base sm:text-lg leading-relaxed font-sans">
                All TamizhTech robotics and electronics products are available on our official store.
              </p>
            </div>

            {/* Right Action Button */}
            <div className="shrink-0 relative z-10">
              <a
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMarketingEvent("store_click", { location: "home_store_band" })}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-accent hover:bg-accent-hover text-white font-black text-sm tracking-wide shadow-xl shadow-accent/25 hover:shadow-accent/40 transition-all hover:scale-105 active:scale-95 group"
              >
                <span>Shop at TTRC.STORE</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
