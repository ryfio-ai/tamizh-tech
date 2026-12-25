"use client";

import React from "react";
import { ShieldCheck, Truck, Clock, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { trackMarketingEvent } from "@/lib/analytics";

interface FinalCtaSectionProps {
  onOpenQuote?: () => void;
}

export function FinalCtaSection({ onOpenQuote }: FinalCtaSectionProps) {
  const whatsappChatUrl =
    "https://wa.me/918148045030?text=Hi%20TAMIZH%20TECH%20PRIVATE%20LIMITED%2C%20I%20would%20like%20to%20discuss%20a%20manufacturing%20or%20robotics%20hardware%20requirement.";

  return (
    <section className="py-24 bg-gradient-to-br from-[#002B66] via-[#0A1F44] to-[#0F1115] text-white relative overflow-hidden" id="quote-cta">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none"
      />

      <div className="container px-6 max-w-5xl mx-auto relative z-10 text-center">
        <AnimatedSection>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-widest font-mono text-white">
              GET STARTED TODAY
            </span>
          </div>

          <h2 style={{ color: "#FFFFFF" }} className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight font-heading leading-tight mb-6 max-w-4xl mx-auto">
            Have a design?{" "}
            <span style={{ color: "#FF9238" }} className="underline decoration-4 decoration-[#FF9238]/40 underline-offset-4">
              Let&apos;s manufacture it.
            </span>
          </h2>

          <p style={{ color: "#E2E8F0" }} className="text-base sm:text-lg lg:text-xl leading-relaxed font-sans max-w-2xl mx-auto mb-10">
            Send your Gerber, STEP, or DXF files for a fast engineering review and direct factory quote from Coimbatore.
          </p>

          {/* Dual CTAs: Get Quote / Upload CAD (Modal) + WhatsApp Text Chat */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto mb-12">
            <button
              onClick={() => {
                trackMarketingEvent("quote_modal_open", { location: "final_cta" });
                onOpenQuote?.();
              }}
              type="button"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-black text-sm tracking-wide shadow-xl transition-all hover:scale-105 active:scale-95 group cursor-pointer"
            >
              <span>Request a Quote &amp; Upload CAD</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackMarketingEvent("whatsapp_click", { location: "final_cta" })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm tracking-wide border border-white/20 transition-all hover:scale-105 active:scale-95 group"
            >
              <FaWhatsapp className="w-4 h-4 text-[#FF9238]" />
              <span>Chat with us</span>
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#FF9238] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div style={{ color: "#FFFFFF" }} className="text-xs font-bold font-heading">Engineering DFM Review</div>
                <div className="text-[11px] text-slate-300">Direct Gerber, STEP &amp; DXF audit</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#FF9238] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div style={{ color: "#FFFFFF" }} className="text-xs font-bold font-heading">IP &amp; NDA Protection</div>
                <div className="text-[11px] text-slate-300">Your CAD files remain confidential</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#FF9238] shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <div style={{ color: "#FFFFFF" }} className="text-xs font-bold font-heading">Pan-India Express</div>
                <div className="text-[11px] text-slate-300">Safe ESD-shielded dispatch</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

