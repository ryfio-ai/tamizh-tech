"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export interface FaqItem {
  question: string;
  answer: string;
  category: "Company" | "DECA" | "General" | "PCB" | "3D Printing" | "Laser Cutting";
}

export const manufacturingFaqs: FaqItem[] = [
  {
    category: "Company",
    question: "What is Tamizh Tech and where is it located?",
    answer:
      "TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) is an Indian robotics and hardware engineering company headquartered in Kurumbapalayam, Coimbatore, Tamil Nadu, India. We develop our own robotics products and provide PCB manufacturing, embedded systems, rapid prototyping, industrial automation, and custom product development.",
  },
  {
    category: "DECA",
    question: "What is DECA and is it commercially available?",
    answer:
      "DECA is a Smart Broiler Poultry Management Robot currently under research and development by Tamizh Tech. It is designed to assist poultry farm operators with litter management, environmental monitoring (ammonia, CO2, temperature, humidity, and litter moisture), and intelligent alerts. DECA is not commercially available yet; pilot interest is open.",
  },
  {
    category: "General",
    question: "What is your Minimum Order Quantity (MOQ) for manufacturing?",
    answer:
      "We have no minimum order quantity for rapid prototyping. You can order as few as 1 single piece for PCB assembly, 3D printing, or stainless steel laser cutting to test and validate your engineering design. For commercial deployments, we scale from small pilot batches to volume production runs.",
  },
  {
    category: "PCB",
    question: "What is the typical turnaround time for PCB fabrication and prototypes?",
    answer:
      "Turnaround time is evaluated per project after reviewing your Gerber, STEP, STL, or DXF files. Bare PCB fabrication typically takes 5 to 8 working days and turnkey PCB assembly takes 8 to 12 working days depending on component availability. Fast-track prototype schedules are evaluated on request.",
  },
  {
    category: "General",
    question: "What CAD and engineering file formats do you accept?",
    answer:
      "For PCB Assembly: Gerber RS-274X or ODB++ files, Bill of Materials (BOM in .csv or .xlsx), and Pick-and-Place (Centroid) data. For 3D Printing: 3D CAD models in STEP, STL, or 3MF format. For SS Laser Cutting: 2D vector CAD drawings in 1:1 scale DXF or DWG format, or 3D STEP models.",
  },
  {
    category: "Laser Cutting",
    question: "Which metals do you cut with your fiber laser?",
    answer:
      "Our CNC fiber laser cutting service is dedicated strictly to Stainless Steel (SS 304 and SS 316) sheet and plate. We do NOT cut wood, MDF, acrylic, aluminum, or mild steel on this machine, preventing cross-contamination and delivering clean mechanical tolerances.",
  },
  {
    category: "General",
    question: "Do you provide embedded systems development and custom product engineering?",
    answer:
      "Yes. Tamizh Tech provides embedded systems hardware and firmware development around ESP32, STM32, and RP2040, along with IoT telemetry, Edge AI hardware, and end-to-end concept-to-delivery product development in Coimbatore.",
  },
  {
    category: "General",
    question: "How can businesses request engineering or manufacturing services?",
    answer:
      "Use the Request a Quote button on our website to share Gerber, STEP, STL, or DXF files, submit an enquiry at tamizhtech.in/contact, email tamizhtechpvtltd@gmail.com, or call/WhatsApp our Coimbatore engineering desk at +91 81480 45030.",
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

