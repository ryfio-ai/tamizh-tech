"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Truck, Cpu, Layers } from "lucide-react";
import { trackMarketingEvent } from "@/lib/analytics";

interface HeroSectionProps {
  onOpenQuote: (service?: string) => void;
}

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-200 pt-24 pb-16 lg:pt-28 lg:pb-20 lg:min-h-[664px] lg:flex lg:items-center">
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* Left: Corporate Positioning */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left gap-5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#C2410C]">
              TAMIZH TECH PRIVATE LIMITED • COIMBATORE, INDIA
            </span>

            <h1 className="font-extrabold text-[#002B66] font-heading tracking-[-0.03em] leading-[1.02] text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
              Engineering What&apos;s Next.
            </h1>

            <p className="text-lg sm:text-xl font-bold text-[#002B66] tracking-tight leading-snug">
              Robotics. Hardware Engineering. Advanced Manufacturing.
            </p>

            <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-[540px]">
              Tamizh Tech develops robotics and hardware products and provides engineering and manufacturing solutions, from concept to delivery.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  trackMarketingEvent("hero_rfq_click", { location: "homepage_hero" });
                  trackMarketingEvent("quote_modal_open", { location: "homepage_hero" });
                  onOpenQuote();
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-full shadow-sm transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#002B66] bg-white hover:bg-slate-50 border border-slate-300 hover:border-[#002B66] rounded-full transition-colors"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Verified Capability Strip */}
            <div className="pt-6 mt-2 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span className="text-xs font-semibold text-[#002B66]">PCB &amp; PCBA</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span className="text-xs font-semibold text-[#002B66]">3D &amp; SS Laser</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span className="text-xs font-semibold text-[#002B66]">In-House QA</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span className="text-xs font-semibold text-[#002B66]">Pan-India</span>
              </div>
            </div>
          </div>

          {/* Right: Authentic Company Visual (fast LCP, zero heavy hero video) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-900 shadow-lg aspect-[16/11]">
              <Image
                src="/hero-combined.jpg"
                alt="Tamizh Tech robotics engineering, PCB assembly and precision hardware manufacturing in Coimbatore"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002B66]/85 via-transparent to-transparent flex flex-col justify-end p-6 sm:p-8">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#FF6A00] mb-1">
                  COIMBATORE, TAMIL NADU • INDIA
                </span>
                <p style={{ color: "#FFFFFF" }} className="text-sm sm:text-base font-bold leading-snug max-w-md">
                  In-house robotics R&amp;D, turnkey PCB assembly, 3D printing, and SS 304/316 fiber laser cutting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
