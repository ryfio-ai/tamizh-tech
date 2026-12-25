"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Trophy,
  ExternalLink,
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  Wrench,
  Compass,
  Zap,
  Bot,
  ChevronRight
} from "lucide-react";
import { QuoteModal } from "@/components/forms/QuoteModal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";

export default function RoboticsCompetitionsClient() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const competitionCategories = [
    {
      title: "Line Follower Robot Competitions",
      category: "Autonomous Systems",
      desc: "Speed-tracking championships requiring 7-array sensor calibration, closed-loop PID algorithms, and micro-metal N20 gearmotors on white/black tracks.",
      specs: "150 × 150 mm bounds • Under 250 grams • Fully autonomous",
      guideHref: "/events/competition/line-follower",
      kitHref: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=competitions_lf",
      icon: Compass
    },
    {
      title: "Robo Race & All-Terrain Trials",
      category: "High-Speed RC",
      desc: "Timed lap obstacle racing challenging 4WD chassis stability over 30° ramps, rumble strips, gravel pits, and chicanes at top speeds.",
      specs: "300 × 250 mm bounds • 2.0 to 3.5 kg • 2.4GHz radio link",
      guideHref: "/events/competition/robo-race",
      kitHref: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=competitions_race",
      icon: Zap
    },
    {
      title: "Robo Soccer Championships",
      category: "Competitive Sports",
      desc: "High-intensity wireless team matches requiring 4-motor differential pushing torque, regulation concave ball scoops, and responsive pilot steering.",
      specs: "250 × 250 mm bounds • 3.0 to 5.0 kg • Front ball scoop",
      guideHref: "/events/competition/robo-soccer",
      kitHref: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=competitions_soccer",
      icon: Trophy
    },
    {
      title: "Robo Sumo & Dohyo Wrestling",
      category: "Tactical Ring Combat",
      desc: "Circular Dohyo ring duels focusing on zero-gap front scraper wedges, high-tack silicone wheel traction, and edge-detecting optical sensors.",
      specs: "Mini Sumo (100mm / 500g) • Standard Sumo (200mm / 3kg)",
      guideHref: "/events/competition/robo-sumo",
      kitHref: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=competitions_sumo",
      icon: Bot
    },
    {
      title: "Robo War & Combat Robotics",
      category: "Extreme Mechanical Battles",
      desc: "Impact-resistant combat vehicle engineering with Grade 5 titanium or Hardox armor, fail-safe cutoffs, and shock-mounted electronic controllers.",
      specs: "Featherweight (13.6 kg) / Beetleweight (1.36 kg) classes",
      guideHref: "/events/competition/robo-war",
      kitHref: "/services/laser-cutting",
      icon: Wrench
    },
    {
      title: "Hovercraft Demonstrations & Trials",
      category: "Aerodynamics & Fluid Cushion",
      desc: "Zero-friction dual-propeller air cushion vehicle maneuvering over land and water surfaces with aerodynamic rudder servo linkages.",
      specs: "Lightweight hull • Central lift fan • 2.4GHz RC yaw rudders",
      guideHref: "/events/competition/general-robotics",
      kitHref: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=competitions",
      icon: Bot
    }
  ];

  return (
    <div className="bg-white text-text-primary text-left">
      {/* ── Breadcrumb Bar ── */}
      <section className="bg-subtle border-b border-border py-4">
        <div className="container px-6">
          <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs text-text-muted font-bold uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <span className="text-text-subtle">/</span>
            <span className="text-accent">Robotics Competitions</span>
          </nav>
        </div>
      </section>

      {/* ── Hero ── */}
      <section className="py-16 md:py-24 border-b border-border bg-gradient-to-b from-subtle/50 to-white">
        <div className="container px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-wide uppercase mb-6">
            <Trophy className="w-3.5 h-3.5" />
            <span>Tournament Engineering Master Hub</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-text-primary uppercase tracking-tight leading-[1.1] mb-6">
            Engineering College Robotics Competitions
          </h1>

          <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-3xl mx-auto font-normal mb-8">
            Complete rulebooks, tournament architectures, motor sizing calculations, and pit preparation strategies for collegiate robotics competitions across Coimbatore, Chennai, Tamil Nadu, and India.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setIsQuoteOpen(true)}
              className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              Request Team Hardware Consultation
            </Button>

            <a
              href="https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=competitions_hub"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-accent/30 text-accent font-bold hover:bg-accent/5 hover:border-accent transition-all text-sm"
            >
              Shop Hardware at TTRC.STORE
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Competitions Master Grid ── */}
      <section className="py-20 bg-white border-b border-border">
        <div className="container px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
              Event Categories
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-text-primary uppercase tracking-tight">
              Standard Tournament Categories & Guides
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Review specific tournament formats, typical arena specs, motor selection guidelines, and matching hardware platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {competitionCategories.map((comp, idx) => {
              const Icon = comp.icon;
              return (
                <Card
                  key={idx}
                  className="p-8 bg-subtle/30 border-border rounded-2xl flex flex-col justify-between hover:border-accent/40 hover:bg-subtle/60 transition-all group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center font-bold">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded bg-black/5 text-text-muted">
                        {comp.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-text-primary group-hover:text-accent transition-colors">
                      {comp.title}
                    </h3>

                    <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                      {comp.desc}
                    </p>

                    <div className="p-2.5 rounded-lg bg-white border border-border text-[11px] font-semibold text-text-secondary">
                      {comp.specs}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border mt-6 flex items-center justify-between text-xs font-bold">
                    <Link
                      href={comp.guideHref}
                      className="text-accent hover:underline flex items-center gap-1"
                    >
                      Rulebook & Guide
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      href={comp.kitHref}
                      className="text-text-muted hover:text-text-primary"
                    >
                      Hardware Kit →
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Team Preparation Strategy ── */}
      <section className="py-20 bg-subtle/40 border-b border-border">
        <div className="container px-6 max-w-4xl space-y-8">
          <div className="text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
              Tournament Blueprint
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-text-primary uppercase tracking-tight">
              Collegiate Team Pit Preparation
            </h2>
          </div>

          <div className="space-y-4 text-xs md:text-sm text-text-secondary">
            <div className="p-6 rounded-xl bg-white border border-border space-y-2">
              <h4 className="font-bold text-text-primary text-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                1. Dedicated Engineering Division of Roles
              </h4>
              <p>
                Allocate specialized team members: a Mechanical Fabricator (chassis/bumper), an Embedded Firmware Developer (microcontroller/PID loops), and a dedicated Pilot (driving drills).
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-border space-y-2">
              <h4 className="font-bold text-text-primary text-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                2. Standardized Spares & Redundancy
              </h4>
              <p>
                Carry pre-calibrated replacement motors, pre-cut silicon tires, spare LiPo batteries, and multiple flashed microcontrollers with varied PID profiles to accommodate unexpected arena lighting or track friction.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-border space-y-2">
              <h4 className="font-bold text-text-primary text-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                3. Technical Inspection Compliance
              </h4>
              <p>
                Always verify robot outer dimensions with a precision digital caliper and weigh with all battery packs installed before reaching the inspection desk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Production ERP Quote Modal ── */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        defaultService="products"
        defaultRequirement="Inquiry regarding robotics competition hardware, team sponsorship, or bulk kit sourcing."
      />
    </div>
  );
}
