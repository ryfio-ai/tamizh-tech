"use client";

import React from "react";
import { Users, Bot, Wrench, Trophy, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { trackMarketingEvent } from "@/lib/analytics";

export function RoboticsClubSection() {
  const joinClubUrl =
    "https://wa.me/918148045030?text=Hi%20TamizhTech%2C%20I%20would%20like%20to%20join%20the%20Tamizh%20Robotics%20Club.";

  return (
    <section className="py-16 bg-white border-t border-border/40 relative overflow-hidden" id="robotics-club">
      <div className="container px-6 max-w-7xl mx-auto relative z-10">
        <AnimatedSection>
          <div className="rounded-3xl bg-gradient-to-br from-[#002B66] via-[#0A1F44] to-[#0F1115] p-8 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-xl border border-white/10">
            {/* Ambient Background decoration */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
              {/* Left Column: Heading & Community Pitch */}
              <div className="max-w-2xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-mono uppercase tracking-wider mb-4">
                  <Users className="w-3.5 h-3.5 text-accent" />
                  <span>COMMUNITY &amp; ROBOT BUILDERS</span>
                </div>

                <h3 style={{ color: "#FFFFFF" }} className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading mb-3 tracking-tight">
                  Join the <span className="text-accent">Tamizh Robotics Club</span>
                </h3>

                <p style={{ color: "#E2E8F0" }} className="text-sm sm:text-base leading-relaxed font-sans mb-6">
                  A high-octane community of hardware innovators, competitive roboticists, and engineering makers in Coimbatore. Build bots, test on competition arenas, and exchange real-world hardware insights.
                </p>

                {/* 3 Benefit Chips */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white">
                    <Trophy className="w-3.5 h-3.5 text-accent" />
                    <span>Arena Testing &amp; Track Access</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white">
                    <Wrench className="w-3.5 h-3.5 text-accent" />
                    <span>Tooling &amp; Prototyping Peer Review</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white">
                    <Bot className="w-3.5 h-3.5 text-accent" />
                    <span>Competition &amp; Arena Collaboration</span>
                  </span>
                </div>
              </div>

              {/* Right Column: CTA Button */}
              <div className="shrink-0 flex flex-col items-center sm:items-end">
                <a
                  href={joinClubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackMarketingEvent("club_join", { location: "home_club_band" })}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-accent hover:bg-accent-hover text-white font-extrabold text-sm shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all hover:scale-105 active:scale-95 group"
                >
                  <span>Join Tamizh Robotics Club</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <span className="text-[11px] text-slate-300 mt-2 font-mono">
                  Direct connection via WhatsApp
                </span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
