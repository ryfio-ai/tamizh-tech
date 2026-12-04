"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export interface FaqItem {
  question: string;
  answer: string;
  category: "General" | "PCB" | "3D Printing" | "Laser Cutting";
}

export const manufacturingFaqs: FaqItem[] = [
  {
    category: "General",
    question: "What is your Minimum Order Quantity (MOQ) for manufacturing?",
    answer:
      "We have no minimum order quantity for rapid prototyping. You can order as few as 1 single piece for PCB assembly, 3D printing, or stainless steel laser cutting to test and validate your engineering design. For commercial deployments, we scale seamlessly from small pilot batches (10–100 units) to volume production runs (1,000–10,000+ units).",
  },
  {
    category: "General",
    question: "What is the typical turnaround time for prototypes and production batches?",
    answer:
      "Turnaround time is evaluated per project after reviewing your Gerber, STEP, STL, or DXF files. Bare PCB fabrication typically takes 5 to 8 working days and turnkey PCB assembly takes 8 to 12 working days depending on component availability. Fast-track prototype schedules are evaluated on request.",
  },
  {
    category: "General",
    question: "What CAD and engineering file formats do you accept?",
    answer:
      "For PCB Assembly: Gerber RS-274X or ODB++ files, Bill of Materials (BOM in .csv or .xlsx), and Pick-and-Place (Centroid) data. For 3D Printing: 3D CAD models in STEP (.step, .stp), STL, or 3MF format. For SS Laser Cutting: 2D vector CAD drawings in 1:1 scale DXF or DWG format, or 3D STEP models.",
  },
  {
    category: "Laser Cutting",
    question: "Which metals do you cut with your fiber laser?",
    answer:
      "Our CNC fiber laser cutting service is dedicated strictly to Stainless Steel (SS 304 and SS 316) sheet and plate. We do NOT cut wood, MDF, acrylic, aluminum, or mild steel on this machine. This strict material discipline prevents cross-contamination, preserves edge cleanliness, and delivers tight mechanical tolerances.",
  },
  {
    category: "PCB",
    question: "Do you handle component sourcing, or can we supply our own parts?",
    answer:
      "We offer both Full Turnkey and Consigned (Kitted) assembly. Under Full Turnkey, we source authentic components directly from authorized tier-1 global and domestic distributors. Under Consigned or Partial Turnkey, you supply your custom ICs or proprietary modules, and we procure the balance of passives and assemble the boards.",
  },
  {
    category: "PCB",
    question: "What quality assurance and testing procedures are performed before dispatch?",
    answer:
      "Every assembled PCB and fabricated assembly undergoes strict visual inspection, optical verification (AOI), and electrical power-rail & continuity bench testing before leaving our facility.",
  },
  {
    category: "General",
    question: "Do you ship manufactured hardware across India?",
    answer:
      "Yes. All hardware is securely packaged in electrostatic discharge (ESD) shielding, moisture barriers, and custom foam inserts, then dispatched Pan-India directly from our manufacturing hub in Coimbatore, Tamil Nadu, via tier-1 express courier networks.",
  },
  {
    category: "General",
    question: "How do I get a manufacturing quote and what are the payment terms?",
    answer:
      "You can click 'Get a Quote' on our website or share your Gerber, STEP, or DXF files directly with our engineering team on WhatsApp at +91 81480 45030. We provide detailed line-item quotes with clear lead times. Prototype runs are invoiced with standard advance payment, while recurring volume production orders support milestone-based commercial terms.",
  },
];

export function ManufacturingFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="py-24 bg-white border-t border-border/40 relative overflow-hidden" id="faq">
      {/* Background ambient decorative gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_100%,rgba(0,43,102,0.03),transparent_70%)] pointer-events-none" />

      <div className="container px-6 max-w-5xl mx-auto relative z-10">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/20 text-accent mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="text-[11px] font-black uppercase tracking-widest font-mono">
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight font-heading leading-tight mb-4">
            Everything you need to know about{" "}
            <span className="text-accent underline decoration-4 decoration-accent/20 underline-offset-4">
              manufacturing with us
            </span>
          </h2>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-sans">
            Clear, transparent answers about our minimum order quantities, lead times, accepted CAD formats, and testing standards.
          </p>
        </AnimatedSection>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {manufacturingFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <AnimatedSection key={idx} delay={idx * 0.04}>
                <div 
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? "border-accent/40 bg-subtle/60 shadow-sm" 
                      : "border-slate-200/90 bg-white hover:border-slate-300"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 focus:outline-hidden"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-xs font-mono font-bold text-accent px-2.5 py-1 rounded-md bg-accent/10 border border-accent/20 shrink-0">
                        {faq.category}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-text-primary font-heading">
                        {faq.question}
                      </h3>
                    </div>
                    <div 
                      className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-accent text-white border-accent" : "text-text-muted bg-white"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 sm:pb-7 text-sm sm:text-base text-text-secondary leading-relaxed font-sans border-t border-slate-200/60 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Bottom Contact Help */}
        <AnimatedSection className="mt-12 text-center">
          <p className="text-sm text-text-secondary mb-3">
            Have a custom engineering requirement or specific manufacturing specification?
          </p>
          <a
            href="https://wa.me/918148045030?text=Hi%20TamizhTech%2C%20I%20have%20a%20technical%20question%20regarding%20manufacturing%20specifications."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-extrabold text-accent hover:text-accent-hover transition-colors font-heading"
          >
            <span>Ask our engineers directly on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}

