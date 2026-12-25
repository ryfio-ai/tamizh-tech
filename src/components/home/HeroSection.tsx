"use client";

import React from "react";
import Link from "next/link";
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

          {/* Right: Corporate Engineering Capabilities Panel */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-[#0A1F44] shadow-lg p-7 sm:p-9 text-white">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
              <div className="relative z-10 flex flex-col gap-6">
                <div className="border-b border-white/15 pb-4">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#FF9238] mb-1.5">
                    COIMBATORE, TAMIL NADU • INDIA
                  </span>
                  <h2 style={{ color: "#FFFFFF" }} className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                    Concept to Manufactured Hardware
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Link
                    href="/services/pcb-design-fabrication-assembly"
                    className="group rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 p-4 transition-colors"
                  >
                    <p style={{ color: "#FFFFFF" }} className="text-sm font-bold flex items-center justify-between gap-2 mb-1">
                      <span>PCB &amp; PCBA</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#FF9238] transition-transform group-hover:translate-x-0.5" />
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      1–4 layer FR-4 fabrication, SMT/THT assembly, no MOQ prototypes.
                    </p>
                  </Link>

                  <Link
                    href="/embedded-systems-coimbatore"
                    className="group rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 p-4 transition-colors"
                  >
                    <p style={{ color: "#FFFFFF" }} className="text-sm font-bold flex items-center justify-between gap-2 mb-1">
                      <span>Embedded &amp; IoT</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#FF9238] transition-transform group-hover:translate-x-0.5" />
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      ESP32, STM32 &amp; RP2040 hardware design and firmware.
                    </p>
                  </Link>

                  <Link
                    href="/services/3d-printing"
                    className="group rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 p-4 transition-colors"
                  >
                    <p style={{ color: "#FFFFFF" }} className="text-sm font-bold flex items-center justify-between gap-2 mb-1">
                      <span>3D Printing</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#FF9238] transition-transform group-hover:translate-x-0.5" />
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      FDM &amp; SLA rapid prototyping in PLA, ABS, PETG and TPU.
                    </p>
                  </Link>

                  <Link
                    href="/services/laser-cutting"
                    className="group rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 p-4 transition-colors"
                  >
                    <p style={{ color: "#FFFFFF" }} className="text-sm font-bold flex items-center justify-between gap-2 mb-1">
                      <span>SS Laser Cutting</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#FF9238] transition-transform group-hover:translate-x-0.5" />
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      CNC fiber laser cutting strictly for SS 304 and SS 316.
                    </p>
                  </Link>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15 text-xs">
                  <span className="font-mono text-slate-300">
                    In-house R&amp;D &amp; B2B Engineering
                  </span>
                  <Link
                    href="/research-and-development/deca"
                    className="inline-flex items-center gap-1.5 font-bold text-[#FF9238] hover:text-white transition-colors"
                  >
                    <span>Explore DECA R&amp;D</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
