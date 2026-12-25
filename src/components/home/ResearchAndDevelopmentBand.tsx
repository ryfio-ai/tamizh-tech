"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, Handshake, Newspaper } from "lucide-react";

const rdPillars = [
  {
    icon: Compass,
    title: "Autonomous Systems & Navigation",
    description:
      "Indoor robot navigation combining 2D LiDAR, depth cameras, and embedded control loops designed for practical operating environments.",
    href: "/research-and-development#robotics-research",
  },
  {
    icon: Cpu,
    title: "Embedded Hardware & Edge AI",
    description:
      "Custom controller PCBs, environmental sensing suites, and camera-assisted inspection research built on ESP32, STM32, and embedded Linux.",
    href: "/research-and-development#embedded-edge-ai",
  },
  {
    icon: Newspaper,
    title: "Validation-Gated Updates",
    description:
      "Transparent stage-based reporting across engineering development, laboratory validation, safety evaluation, and field trials.",
    href: "/research-and-development#development-updates",
  },
  {
    icon: Handshake,
    title: "Industry & Research Partnerships",
    description:
      "Collaborative R&D programs with commercial operators, agricultural stakeholders, OEMs, and academic research groups.",
    href: "/research-and-development#partnerships",
  },
];

export function ResearchAndDevelopmentBand() {
  return (
    <section className="py-20 lg:py-24 bg-white border-t border-slate-200">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#C2410C] block mb-2">
              RESEARCH &amp; DEVELOPMENT
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#002B66] font-heading tracking-tight">
              Applied Robotics &amp; Hardware Innovation
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mt-3">
              Internal product R&amp;D connects directly to our Coimbatore prototyping and manufacturing capabilities, accelerating the path from concept to validated hardware.
            </p>
          </div>
          <Link
            href="/research-and-development"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#C2410C] hover:text-[#9A3412] whitespace-nowrap"
          >
            <span>Explore R&amp;D Programs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rdPillars.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-[#FF6A00]/40 p-6 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#002B66] group-hover:text-[#FF6A00] flex items-center justify-center mb-4 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#002B66] font-heading mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#C2410C]">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
