"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { HOME_AEO_FAQS, type HomeFaqItem } from "@/data/homeFaqs";

export type FaqItem = HomeFaqItem;
export const manufacturingFaqs = HOME_AEO_FAQS;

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

