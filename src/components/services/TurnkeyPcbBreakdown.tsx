"use client";

import React from "react";
import { 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Layers, 
  Cpu, 
  ArrowRight, 
  MapPin, 
  Truck, 
  PackageCheck, 
  SearchCheck, 
  FileCheck,
  Workflow
} from "lucide-react";

interface TurnkeyPcbBreakdownProps {
  onOpenQuote?: () => void;
}

export function TurnkeyPcbBreakdown({ onOpenQuote }: TurnkeyPcbBreakdownProps) {
  return (
    <section className="py-16 md:py-24 border-b border-border/30 bg-slate-50/70 text-left">
      <div className="container px-4 sm:px-6 max-w-6xl mx-auto space-y-16">
        
        {/* ── 1. DEFINITION & AEO ANSWER BLOCK ── */}
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(255, 107, 0,0.06)_0%,transparent_70%)] pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#FF6B00] text-xs font-bold uppercase tracking-wider">
                <Workflow className="w-3.5 h-3.5" />
                <span>Industry Standard Definition</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Coimbatore Engineering Facility • Pan-India Delivery</span>
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 font-heading tracking-tight mb-4">
              What Is Turnkey PCB Assembly?
            </h2>

            {/* Direct AEO Citation Box */}
            <blockquote className="p-5 sm:p-6 rounded-2xl bg-orange-50/50 border-l-4 border-[#FF6B00] text-slate-800 text-base sm:text-lg leading-relaxed font-sans mb-6">
              <strong className="text-slate-950 font-bold">Turnkey PCB assembly</strong> is an end-to-end manufacturing service where a single provider manages every step of creating a printed circuit board, including design file review, component procurement, bare board fabrication, surface mount (SMT) and through-hole assembly, testing, and final delivery.
            </blockquote>

            <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">
              At Tamizh Tech, our Coimbatore electronics facility operates an integrated turnkey pipeline tailored for robotics builders, IoT innovators, hardware startups, and commercial electronics OEMs across India. You provide the design files (Gerber RS-274X & BOM), and we deliver complete, verified, bench-tested circuit assemblies ready for deployment.
            </p>
          </div>
        </div>

        {/* ── 2. WHAT IS INCLUDED (4 STAGES) ── */}
        <div>
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-2 block">
              End-to-End Scope of Work
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading tracking-tight">
              What Is Included in Turnkey PCB Assembly?
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Every phase of electronics manufacturing is consolidated under one roof to guarantee precision and eliminate vendor coordination bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                icon: PackageCheck,
                title: "Component Sourcing",
                desc: "We buy all parts listed in your Bill of Materials (BOM) strictly from authorized global distributors (Mouser, DigiKey, Element14, LCSC). Full traceability with anti-counterfeit screening.",
                badge: "100% Authorized Parts"
              },
              {
                step: "02",
                icon: Layers,
                title: "PCB Fabrication",
                desc: "Manufacturing bare circuit boards according to your Gerber RS-274X files and dimensions. Available in 1, 2, and 4-layer FR-4 with Lead-Free HASL or ENIG gold surface finishes.",
                badge: "1–4 Layer FR-4"
              },
              {
                step: "03",
                icon: Cpu,
                title: "SMT & THT Assembly",
                desc: "High-precision surface mount placement via automated SMT pick-and-place, multi-zone reflow soldering, and wave/manual soldering for durable through-hole connectors and terminals.",
                badge: "SMT + Through-Hole"
              },
              {
                step: "04",
                icon: SearchCheck,
                title: "Testing & Inspection",
                desc: "Rigorous quality control using Automated Optical Inspection (AOI), X-ray for BGAs/QFNs, In-Circuit Testing (ICT), DC power rail validation, and initial firmware bring-up.",
                badge: "AOI & Functional Test"
              }
            ].map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-[#FF6B00]/40 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-black text-[#FF6B00] bg-orange-50 px-2.5 py-1 rounded-md">
                        Stage {stage.step}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-[#FF6B00] group-hover:text-white transition-colors flex items-center justify-center text-slate-700">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mb-2 group-hover:text-[#FF6B00] transition-colors">
                      {stage.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {stage.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      {stage.badge}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 3. FULL VS PARTIAL TURNKEY COMPARISON MATRIX ── */}
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-2 block">
              Engagement Models
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading tracking-tight">
              Full vs. Partial Turnkey PCB Assembly
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Choose the manufacturing model that best matches your hardware procurement and component inventory strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Turnkey Card */}
            <div className="p-6 sm:p-7 rounded-2xl border-2 border-orange-200/90 bg-orange-50/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#FF6B00] text-white text-xs font-bold uppercase tracking-wider">
                    Recommended
                  </span>
                  <span className="text-xs font-bold text-slate-500">100% Hands-Off</span>
                </div>
                <h4 className="text-xl font-black text-slate-900 font-heading mb-2">
                  Full Turnkey PCB Assembly
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  Tamizh Tech handles 100% of the manufacturing process from end to end. We source every single resistor, capacitor, and IC from authorized distributors, fabricate the bare boards, assemble, and test the final hardware.
                </p>

                <div className="space-y-2.5 mb-6 text-xs text-slate-700">
                  {[
                    "Client only provides: Gerber RS-274X files & BOM spreadsheet",
                    "Tamizh Tech handles 100% part procurement & authorized vendor sourcing",
                    "Zero supply-chain delays or inter-vendor shipping wait times",
                    "Complete pre-production DFM check and footprint validation",
                    "Fully bench-tested, cleaned, and antistatic-packed delivery"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-orange-200/60">
                <span className="text-xs font-semibold text-slate-600">
                  Best for: Startups, rapid prototypes, R&D teams & companies seeking maximum speed.
                </span>
              </div>
            </div>

            {/* Partial Turnkey Card */}
            <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                    Consignment Model
                  </span>
                  <span className="text-xs font-bold text-slate-500">Hybrid Sourcing</span>
                </div>
                <h4 className="text-xl font-black text-slate-900 font-heading mb-2">
                  Partial Turnkey (Consigned Assembly)
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  You supply custom, proprietary, pre-flashed, or hard-to-find components yourself, while Tamizh Tech sources all standard passive SMD parts, fabricates the circuit boards, and manages full PCBA assembly.
                </p>

                <div className="space-y-2.5 mb-6 text-xs text-slate-700">
                  {[
                    "Client supplies: Proprietary ICs, custom connectors, or existing inventory",
                    "Tamizh Tech sources: All standard SMD passives, diodes, and regulators",
                    "We manufacture the bare multi-layer FR-4 circuit boards",
                    "High-speed automated SMT and manual through-hole soldering",
                    "Inspection, bench bring-up, and continuity verification"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-600">
                  Best for: Teams with existing component stock, custom ASICs, or specialized sensors.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 4. KEY BENEFITS (SEO / AEO VALUE) ── */}
        <div>
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-2 block">
              Strategic Advantages
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading tracking-tight">
              Key Benefits of Turnkey PCB Assembly
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Why hardware engineering teams choose our unified Coimbatore turnkey service over fragmented multi-vendor manufacturing:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF6B00] mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-2">
                Single Point of Contact
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                You never need to coordinate between separate board fabricators, parts distributors, and assembly houses. If any component has an obsolete footprint or trace clearance issue, our engineering team handles it directly with zero finger-pointing.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF6B00] mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-2">
                Faster Lead Times
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Streamlined internal workflows completely remove waiting gaps between different supply chain vendors. Bare board fabrication runs concurrently with component procurement, allowing immediate assembly upon board completion.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF6B00] mb-4">
                <FileCheck className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-2">
                Lower Manufacturing Risk
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our engineers verify component compatibility, pinouts, lifecycle status (NRND/EOL), and netlists early. Catching design or sourcing mismatches before copper etching prevents expensive board re-spins and wasted prototypes.
              </p>
            </div>
          </div>
        </div>

        {/* ── 5. GEO STRIP: COIMBATORE HUB & PAN-INDIA LOGISTICS ── */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1.5 text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B00] uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Coimbatore Local Engineering Hub &bull; Pan-India Dispatch</span>
            </div>
            <h4 className="text-lg sm:text-xl font-bold font-heading text-white">
              Ready to Manufacture Your Custom Circuit Boards?
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Same-day local pickup in Coimbatore or secure anti-static tracked courier shipping across Tamil Nadu, Bangalore, Chennai, Hyderabad, and nationwide India.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href="https://wa.me/918148045030?text=Hi%20TamizhTech,%20I%20want%20a%20quotation%20for%20Turnkey%20PCB%20Assembly%20(Full%2FPartial%20Turnkey)."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <button className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#e05e00] rounded-xl shadow-md transition-all">
                <span>Request Turnkey Quote</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </a>
            {onOpenQuote && (
              <button
                onClick={onOpenQuote}
                className="hidden sm:inline-flex items-center justify-center px-5 py-3 text-xs sm:text-sm font-bold text-slate-200 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 transition-all"
              >
                Online Form
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
