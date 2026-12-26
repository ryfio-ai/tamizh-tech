"use client";

import React from "react";
import { FileSearch, ShoppingCart, Layers, ShieldCheck, Factory, Truck, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const processSteps = [
  {
    step: "01",
    title: "Design Review",
    subtitle: "DFM & Gerber/CAD Audit",
    desc: "In-house engineers verify your Gerber, STEP, STL, or DXF files for Design for Manufacturability (DFM) prior to production.",
    icon: FileSearch,
  },
  {
    step: "02",
    title: "Sourcing",
    subtitle: "Raw Materials & Components",
    desc: "Procurement of authentic electronic components and verified SS 304/316 sheet stock.",
    icon: ShoppingCart,
  },
  {
    step: "03",
    title: "Prototype",
    subtitle: "Rapid First-Article Build",
    desc: "Single-piece or small-batch prototype fabrication with fast turnaround evaluated per project.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Testing",
    subtitle: "Bench & Inspection QA",
    desc: "Visual AOI, mechanical dimension checks, and power-rail bring-up verification before customer approval.",
    icon: ShieldCheck,
  },
  {
    step: "05",
    title: "Batch Production",
    subtitle: "Volume Assembly & Cutting",
    desc: "Scalable SMT assembly lines, nesting-optimized laser production, and multi-unit batch 3D printing.",
    icon: Factory,
  },
  {
    step: "06",
    title: "Delivery",
    subtitle: "Insured Pan-India Dispatch",
    desc: "ESD-safe protective packaging, custom metal crates, and door-to-door express logistics across India.",
    icon: Truck,
  },
];

export function ProcessStepperSection() {
  return (
    <section className="section bg-white py-24 border-t border-border/30">
      <div className="container px-6 max-w-7xl mx-auto">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-[#FF6B00] text-xs font-bold tracking-wider uppercase mb-3">
            <span>Structured Hardware Lifecycle</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight text-text-primary uppercase leading-tight">
            Prototype-to-Production{" "}
            <span className="text-accent underline decoration-4 decoration-accent/25 underline-offset-4">
              Process Stepper
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-text-secondary leading-relaxed">
            From initial CAD or Gerber drop to scalable batch deliveries across India.
          </p>
        </AnimatedSection>

        {/* 6-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {processSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white border border-border/80 hover:border-accent/40 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between text-left group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-black text-accent bg-accent/10 px-2 py-0.5 rounded">
                      STEP {item.step}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-slate-50 group-hover:bg-accent/10 flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4 text-slate-500 group-hover:text-accent transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-text-primary mb-1 group-hover:text-accent transition-colors font-heading">
                    {item.title}
                  </h3>
                  <div className="text-[10px] font-semibold text-accent uppercase tracking-wider mb-2">
                    {item.subtitle}
                  </div>
                  <p className="text-[11px] text-text-secondary leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>

                {idx < 5 && (
                  <div className="hidden lg:flex justify-end pt-4 text-slate-300 group-hover:text-accent group-hover:translate-x-1 transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

