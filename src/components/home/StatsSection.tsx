"use client";

import React from "react";
import { StatCounter } from "@/components/ui/StatCounter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Award, Building2, Layers, Cpu } from "lucide-react";

const metrics = [
  {
    icon: Building2,
    target: 15,
    suffix: "+",
    label: "Industry & OEM Partners",
    description: "Startups and OEMs trusting our electronics and mechanical fabrication.",
    accentStyle: "bg-[#002B66]/5 text-[#002B66] group-hover:bg-[#002B66] group-hover:text-white",
    numberColor: "!text-[#002B66]",
  },
  {
    icon: Award,
    target: 180,
    suffix: "+",
    label: "Podium Wins",
    description: "Secured by robotics teams using our in-house engineered platforms.",
    accentStyle: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white",
    numberColor: "!text-accent",
  },
  {
    icon: Cpu,
    target: 30,
    suffix: "+",
    label: "Projects Delivered",
    description: "Custom electronics, firmware builds, and end-to-end hardware solutions.",
    accentStyle: "bg-[#002B66]/5 text-[#002B66] group-hover:bg-[#002B66] group-hover:text-white",
    numberColor: "!text-[#002B66]",
  },
  {
    icon: Layers,
    target: 50,
    suffix: "+",
    label: "Precision Parts Shipped",
    description: "Assembled PCBs, 3D printed components, and fiber laser-cut steel parts.",
    accentStyle: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white",
    numberColor: "!text-accent",
  },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-subtle border-t border-border/40 relative overflow-hidden" id="stats">
      <div className="container px-6 max-w-7xl mx-auto relative z-10">
        <AnimatedSection className="max-w-2xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/20 text-accent mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-widest font-mono">
              MANUFACTURING METRICS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight font-heading leading-tight mb-3">
            Proven reliability in{" "}
            <span className="text-accent underline decoration-4 decoration-accent/20 underline-offset-4">
              every batch
            </span>
          </h2>
          <p className="text-sm sm:text-base text-text-secondary font-sans">
            Our track record speaks through functional hardware deployed across startups, industries, and engineering arenas.
          </p>
        </AnimatedSection>

        {/* Uniform 4 Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <AnimatedSection key={metric.label} delay={idx * 0.06} className="h-full">
                <div className="bg-white rounded-2xl border border-slate-200/90 p-7 shadow-xs hover:shadow-md hover:border-accent/40 transition-all flex flex-col justify-between h-full group">
                  <div>
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 ${metric.accentStyle}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <StatCounter
                      customCard
                      target={metric.target}
                      suffix={metric.suffix}
                      label={metric.label}
                      numberClassName={`text-4xl font-black font-mono !mb-1.5 ${metric.numberColor}`}
                      labelClassName="text-xs font-extrabold uppercase tracking-wider !text-[#002B66] font-heading block"
                    />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-4 pt-4 border-t border-slate-100">
                    {metric.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
