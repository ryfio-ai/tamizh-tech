"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Printer, Scissors, Activity, Radio, Eye, Plane, Factory, Wrench, ArrowRight } from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { Card } from "@/components/ui/Card";

const machineryCapabilities = [
  {
    icon: Cpu,
    title: "SMT & THT Assembly Line",
    desc: "Surface-mount and through-hole assembly and rework stations for 1–4 layer FR-4 circuit boards.",
    tag: "Electronics",
    spec: "Fine-pitch QFP / SMD & THT",
  },
  {
    icon: Activity,
    title: "Inspection & Bench Bring-Up",
    desc: "Visual quality inspection, optical verification, digital oscilloscopes, and power-rail testing bench.",
    tag: "Quality Testing",
    spec: "Power-Rail & Continuity Checks",
  },
  {
    icon: Printer,
    title: "FDM & SLA 3D Printing Farm",
    desc: "Multi-material printing lineup capable of PLA, ABS, PETG, and flexible TPU rapid prototyping and batch production.",
    tag: "Additive",
    spec: "FDM & High-Resolution SLA",
  },
  {
    icon: Scissors,
    title: "High-Power Fiber Laser Cutting",
    desc: "Dedicated fiber laser for sheet metal processing strictly in Stainless Steel (SS 304 & SS 316).",
    tag: "Metal Fabrication",
    spec: "SS 304 & SS 316 Sheet Metal",
  },
];

const engineeringSkills = [
  {
    icon: Cpu,
    title: "Embedded Systems",
    desc: "ARM Cortex, STM32, ESP32, bare-metal C/C++, and RTOS firmware architecture.",
    href: "/services#embedded",
  },
  {
    icon: Radio,
    title: "IoT & Industrial Telemetry",
    desc: "Modbus, MQTT, RS485, sensor node hardware, and telemetry gateways.",
    href: "/services#iot",
  },
  {
    icon: Eye,
    title: "AI & Computer Vision",
    desc: "OpenCV, edge inference models, defect inspection, and real-time vision guidance.",
    href: "/services#ai",
  },
  {
    icon: Plane,
    title: "UAV & Drone Electronics",
    desc: "Custom flight electronics, power distribution boards, and airframe integration.",
    href: "/services#drone",
  },
  {
    icon: Factory,
    title: "Industrial Automation",
    desc: "PLC control panels, SCADA dashboards, conveyor automation, and machine retrofitting.",
    href: "/services/industrial-automation",
  },
];

export function InHouseCapabilitiesSection() {
  return (
    <section className="section bg-subtle py-24 border-t border-border/30">
      <div className="container px-6 max-w-7xl mx-auto">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/80 text-slate-800 text-xs font-bold tracking-wider uppercase mb-3">
            <span>In-House Infrastructure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight text-text-primary uppercase leading-tight">
            Machinery & In-House{" "}
            <span className="text-accent underline decoration-4 decoration-accent/25 underline-offset-4">
              Engineering Disciplines
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-text-secondary leading-relaxed">
            All design review, fabrication, assembly, and testing are performed in our Coimbatore facility.
          </p>
        </AnimatedSection>

        {/* Machinery Row (4 blocks) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {machineryCapabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card
                key={idx}
                className="p-6 bg-white border border-border/80 rounded-2xl shadow-sm hover:shadow-md hover:border-accent/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-text-primary mb-2 font-heading tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 text-[10px] font-mono text-accent font-semibold">
                  {item.spec}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Engineering Disciplines Header */}
        <div className="mb-6 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-accent block">
            Engineering Competencies
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-text-primary font-heading uppercase tracking-tight">
            Integrated Hardware Disciplines
          </h3>
        </div>

        {/* Engineering Disciplines Cards (5 compact cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {engineeringSkills.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <Link
                key={idx}
                href={skill.href}
                className="p-4 bg-white border border-border/80 rounded-xl shadow-2xs hover:shadow-sm hover:border-accent/40 transition-all group flex flex-col justify-between text-left"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-accent/10 text-slate-700 group-hover:text-accent flex items-center justify-center mb-3 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-text-primary group-hover:text-accent transition-colors mb-1 font-heading">
                    {skill.title}
                  </h4>
                  <p className="text-[11px] text-text-muted leading-relaxed line-clamp-3">
                    {skill.desc}
                  </p>
                </div>
                <div className="pt-3 flex items-center gap-1 text-[10px] font-bold text-accent group-hover:translate-x-0.5 transition-transform">
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

