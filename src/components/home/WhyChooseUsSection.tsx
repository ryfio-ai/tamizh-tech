"use client";

import React from "react";
import { 
  Layers, 
  BadgePercent, 
  ShieldCheck, 
  Zap, 
  MapPin, 
  ArrowUpRight 
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

interface Advantage {
  icon: React.ElementType;
  title: string;
  tagline: string;
  description: string;
  stat?: string;
  statLabel?: string;
}

const advantages: Advantage[] = [
  {
    icon: Layers,
    title: "One-Stop Hardware Manufacturing",
    tagline: "Electronics + Mechanical + Laser Under One Roof",
    description:
      "Eliminate fragmented supply chains. We handle PCB assembly, custom 3D printed enclosures, and laser-cut structural steel in-house at our Coimbatore facility.",
    stat: "3-in-1",
    statLabel: "Integrated Facility",
  },
  {
    icon: BadgePercent,
    title: "Direct Factory Pricing",
    tagline: "Zero Middlemen & Transparent Billing",
    description:
      "Work directly with our fabrication engineers. No trading brokers, no hidden import handling markups, and clear per-unit tiering from 1 to 10,000 units.",
    stat: "100%",
    statLabel: "Direct Factory",
  },
  {
    icon: ShieldCheck,
    title: "In-House Quality Assurance",
    tagline: "Rigorous Multi-Stage Testing & DFM",
    description:
      "Every assembled board and fabricated part undergoes comprehensive visual, electrical, and dimensional quality verification before leaving our facility.",
    stat: "0-Defect",
    statLabel: "Quality Focus",
  },
  {
    icon: Zap,
    title: "Rapid Turnaround Times",
    tagline: "Compressing Time-to-Market",
    description:
      "Get rapid prototypes manufactured and dispatched in days, not months. Accelerate your testing, validation, and product launch milestones without delays.",
    stat: "Pan-India",
    statLabel: "Express Dispatch",
  },
  {
    icon: MapPin,
    title: "Make in India, Rooted in Coimbatore",
    tagline: "Industrial Heritage & Engineering Excellence",
    description:
      "Built inside Tamil Nadu's premier precision manufacturing and hardware ecosystem. Dependable, localized hardware production you can count on.",
    stat: "TN Made",
    statLabel: "Coimbatore Hub",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-white border-t border-border/40 relative overflow-hidden" id="why-us">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container px-6 max-w-7xl mx-auto relative z-10">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/20 text-accent mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-widest font-mono">
              THE TAMIZHTECH ADVANTAGE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight font-heading leading-tight mb-4">
            Why hardware innovators{" "}
            <span className="text-accent underline decoration-4 decoration-accent/20 underline-offset-4">
              manufacture with us
            </span>
          </h2>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-sans">
            Hardware is hard when you coordinate five different vendors. We bring the entire prototype-to-production stack into a single, accountable manufacturing partner.
          </p>
        </AnimatedSection>

        {/* Feature Bento Grid: 2 top large cards, 3 bottom cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {advantages.map((adv, idx) => {
            const Icon = adv.icon;
            const isLarge = idx === 0 || idx === 1;
            return (
              <AnimatedSection 
                key={idx} 
                delay={idx * 0.08}
                className={isLarge && idx === 0 ? "lg:col-span-2" : ""}
              >
                <div className="h-full bg-subtle rounded-2xl border border-slate-200/90 p-8 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] hover:shadow-lg hover:border-accent/30 transition-all flex flex-col justify-between group">
                  <div>
                    {/* Top row: Icon + Stat pill */}
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white text-primary border border-slate-200 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-xs">
                        <Icon className="w-6 h-6" />
                      </div>
                      {adv.stat && (
                        <div className="text-right">
                          <div className="text-lg font-black font-mono text-primary group-hover:text-accent transition-colors">
                            {adv.stat}
                          </div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                            {adv.statLabel}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Tagline mini label */}
                    <div className="text-[11px] font-bold uppercase tracking-wider text-accent mb-2 font-mono">
                      {adv.tagline}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-black text-text-primary mb-3 font-heading">
                      {adv.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-text-secondary leading-relaxed font-sans">
                      {adv.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-text-secondary group-hover:text-primary transition-colors">
                    <span>Precision Indian Engineering</span>
                    <ArrowUpRight className="w-4 h-4 text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

