"use client";

import React from "react";
import { Target, Compass, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function MissionVisionSection() {
  return (
    <section
      className="py-20 bg-gradient-to-br from-[#002B66] via-[#0A1F44] to-[#0F1115] text-white relative overflow-hidden"
      id="mission-vision"
    >
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"
      />

      <div className="container px-6 max-w-7xl mx-auto relative z-10">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span className="text-[11px] font-black uppercase tracking-widest font-mono text-white">
              OUR PURPOSE &amp; DIRECTION
            </span>
          </div>

          <h2 style={{ color: "#FFFFFF" }} className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-heading leading-tight mb-4">
            Powering the future of{" "}
            <span className="text-[#FF6B00] underline decoration-4 decoration-[#FF6B00]/60 underline-offset-4">
              Made-in-India hardware
            </span>
          </h2>

          <p style={{ color: "#E2E8F0" }} className="text-base sm:text-lg leading-relaxed font-sans">
            We are dedicated to building a world-class manufacturing powerhouse in Tamil Nadu, eliminating hardware dependency and empowering Indian builders.
          </p>
        </AnimatedSection>

        {/* Two-Column Grid for Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Mission Column */}
          <AnimatedSection delay={0.1}>
            <div className="h-full bg-white/5 backdrop-blur-xs rounded-2xl border border-white/15 p-8 sm:p-10 hover:border-accent/50 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#FF6B00]/20 border border-[#FF6B00]/30 text-[#FF6B00] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Target className="w-7 h-7" />
                </div>

                <div className="text-xs font-black uppercase tracking-widest text-[#FF6B00] mb-2 font-mono">
                  OUR MISSION
                </div>

                <h3 style={{ color: "#FFFFFF" }} className="text-2xl sm:text-3xl font-black mb-4 font-heading">
                  Accelerating Hardware Realization
                </h3>

                <blockquote style={{ color: "#F1F5F9" }} className="text-lg sm:text-xl font-medium leading-relaxed font-sans italic border-l-2 border-accent pl-4 my-4">
                  &ldquo;To help Indian startups and industries turn ideas into reliable, manufacturable hardware quickly, affordably and under one roof.&rdquo;
                </blockquote>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>Integrated Engineering</span>
                <span className="font-mono text-[#FF6B00]">Coimbatore, TN</span>
              </div>
            </div>
          </AnimatedSection>

          {/* Vision Column */}
          <AnimatedSection delay={0.2}>
            <div className="h-full bg-white/5 backdrop-blur-xs rounded-2xl border border-white/15 p-8 sm:p-10 hover:border-accent/50 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 text-white flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Compass className="w-7 h-7" />
                </div>

                <div className="text-xs font-black uppercase tracking-widest text-[#FF6B00] mb-2 font-mono">
                  OUR VISION
                </div>

                <h3 style={{ color: "#FFFFFF" }} className="text-2xl sm:text-3xl font-black mb-4 font-heading">
                  India&rsquo;s Most Trusted Hardware Partner
                </h3>

                <blockquote style={{ color: "#F1F5F9" }} className="text-lg sm:text-xl font-medium leading-relaxed font-sans italic border-l-2 border-white/40 pl-4 my-4">
                  &ldquo;To become India&rsquo;s most trusted partner for robotics and electronics product manufacturing, powering the next generation of Made-in-India hardware.&rdquo;
                </blockquote>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>Self-Reliant Hardware Ecosystem</span>
                <span className="font-mono text-slate-200">Make In India</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
