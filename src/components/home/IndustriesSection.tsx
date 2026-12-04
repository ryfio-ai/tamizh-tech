"use client";

import React from "react";
import Link from "next/link";
import { 
  Rocket, 
  Bot, 
  Car, 
  Cpu, 
  Radio, 
  FlaskConical, 
  ArrowRight, 
  CheckCircle2 
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

interface Industry {
  icon: React.ElementType;
  title: string;
  badge: string;
  description: string;
  capabilities: string[];
}

const industries: Industry[] = [
  {
    icon: Rocket,
    title: "Hardware Startups",
    badge: "Agile Prototyping",
    description: "Rapid iteration from early breadboard concepts to investor-ready functional prototypes and initial pilot production runs.",
    capabilities: [
      "Fast DFM feedback & design optimization",
      "Low-volume 1-100 unit production batches",
      "Enclosure prototyping & rapid PCB fab"
    ],
  },
  {
    icon: Bot,
    title: "Robotics & Automation",
    badge: "Systems & Mechanisms",
    description: "High-precision mechanical chassis, sensor brackets, and high-current motor control boards engineered for harsh kinematics.",
    capabilities: [
      "Rigid SS 304/316 chassis & motor mounts",
      "Custom multi-layer motor driver PCBs",
      "Functional 3D-printed gears, pulleys & grips"
    ],
  },
  {
    icon: Car,
    title: "Automotive & Electric Mobility",
    badge: "Reliability & Durability",
    description: "Robust electronics assemblies, battery management enclosures, and vibration-resistant stainless steel structural hardware.",
    capabilities: [
      "Laser-cut battery brackets & busbars",
      "High-power PCB layouts with thick copper",
      "PETG/ABS thermal-resistant enclosures"
    ],
  },
  {
    icon: Cpu,
    title: "Industrial OEMs & Automation",
    badge: "Mission Critical",
    description: "Custom PLC carrier boards, industrial IoT gateway devices, and ruggedized control panels built for 24/7 continuous operation.",
    capabilities: [
      "Heavy-duty DIN rail enclosures",
      "SMT/THT mixed technology assemblies",
      "Precision cut stainless front panels"
    ],
  },
  {
    icon: Radio,
    title: "Consumer & Smart Electronics",
    badge: "Compact Form Factors",
    description: "High-density SMT layout assembly, ergonomic exterior enclosures, and sleek production packaging for consumer gadgets.",
    capabilities: [
      "Compact multi-layer FR-4 circuit boards",
      "Ultra-fine SLA 3D printing for smooth finishes",
      "Component sourcing with verified provenance"
    ],
  },
  {
    icon: FlaskConical,
    title: "R&D Labs & Scientific Research",
    badge: "Bespoke Engineering",
    description: "Custom test fixtures, specialized sensor breakout boards, and custom-machined scientific test apparatus.",
    capabilities: [
      "1-off proof-of-concept experimental rigs",
      "Custom wiring and test jig fabrication",
      "Quick turnaround on iteration changes"
    ],
  },
];

export function IndustriesSection() {
  return (
    <section className="py-24 bg-subtle border-t border-border/40 relative overflow-hidden" id="industries">
      {/* Background Subtle Grid */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"
      />

      <div className="container px-6 max-w-7xl mx-auto relative z-10">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/20 text-accent mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-widest font-mono">
              SECTORS & APPLICATIONS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight font-heading leading-tight mb-4">
            Built for innovators across{" "}
            <span className="text-accent underline decoration-4 decoration-accent/20 underline-offset-4">
              every hardware vertical
            </span>
          </h2>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-sans">
            From early-stage bootstrapped hardware startups to established industrial OEMs, we provide the integrated electronics and mechanical fabrication required to scale.
          </p>
        </AnimatedSection>

        {/* 6 Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <AnimatedSection key={idx} delay={idx * 0.07}>
                <div className="h-full bg-white rounded-2xl border border-slate-200/80 p-7 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-lg hover:border-accent/30 transition-all flex flex-col justify-between group">
                  <div>
                    {/* Top: Icon + Badge */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-mono">
                        {ind.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-black text-text-primary mb-3 font-heading group-hover:text-primary transition-colors">
                      {ind.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-text-secondary leading-relaxed mb-6 font-sans">
                      {ind.description}
                    </p>

                    {/* Capabilities bullets */}
                    <div className="space-y-2.5 pt-4 border-t border-slate-100 mb-6">
                      {ind.capabilities.map((cap, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span className="text-xs text-text-secondary font-medium leading-snug">
                            {cap}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Link */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href="/solutions"
                      className="text-xs font-bold text-text-primary group-hover:text-accent flex items-center gap-1.5 transition-colors"
                    >
                      <span>Explore solutions</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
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

