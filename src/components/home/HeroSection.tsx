"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Star, ShieldCheck, Truck, Users, Award, ExternalLink } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { trackMarketingEvent } from "@/lib/analytics";

interface HeroSectionProps {
  onOpenQuote: (service?: string) => void;
}

const heroSlides = [
  {
    id: "pcb-assembly",
    badge: "ELECTRONICS MANUFACTURING",
    title: "Turnkey PCB Assembly & Fabrication",
    subtitle: "1–4 layer FR-4 circuit boards, automated SMT/THT assembly, and bench testing in Coimbatore.",
    videoSrc: "/pcb1.mp4",
    image: "/pcb.jpg",
    imageAlt: "Turnkey PCB Assembly and SMT line in Coimbatore",
    href: "/services/pcb-design-fabrication-assembly",
    ctaText: "Explore PCB Services",
    eyebrow: "TURNKEY PCB FABRICATION, SMT ASSEMBLY & COMPONENT SOURCING",
    isExternal: false,
  },
  {
    id: "3d-printing",
    badge: "ADDITIVE MANUFACTURING",
    title: "High-Precision 3D Printing (FDM + SLA)",
    subtitle: "Functional prototypes and batch production parts in PLA, ABS, PETG, and TPU materials.",
    videoSrc: "/3d printing.mp4",
    image: "/service/3d-printing-services.png",
    imageAlt: "Precision 3D printing and additive prototyping",
    href: "/services/3d-printing",
    ctaText: "Explore 3D Printing",
    eyebrow: "RAPID PROTOTYPING & FUNCTIONAL BATCH PRODUCTION",
    isExternal: false,
  },
  {
    id: "laser-cutting",
    badge: "PRECISION METAL FABRICATION",
    title: "Stainless Steel Fiber Laser Cutting",
    subtitle: "Strictly metal cutting for SS 304 & SS 316 sheet. Clean, burr-free chassis and brackets.",
    videoSrc: "/laser-cutting.mp4",
    image: "/laser-cut.jpg",
    imageAlt: "Fiber laser cutting stainless steel 304 and 316 sheet in Coimbatore",
    href: "/services/laser-cutting",
    ctaText: "Explore Laser Cutting",
    eyebrow: "STRICTLY METAL (SS 304 & SS 316) — NOT WOOD OR MDF",
    isExternal: false,
  },
  {
    id: "ttrc-store",
    badge: "IN-HOUSE ROBOTICS PRODUCTS",
    title: "Official Tamizh Tech Store (ttrc.store)",
    subtitle: "All TamizhTech robotics and electronics products are available on our official store.",
    videoSrc: null,
    image: "/hero-combined.jpg",
    imageAlt: "Tamizh Tech Robotics official store",
    href: "https://www.ttrc.store/",
    ctaText: "Visit TTRC Store",
    eyebrow: "INDIGENOUS HARDWARE DESIGNED & ASSEMBLED IN TAMIL NADU",
    isExternal: true,
  },
];

function LazyVideo({ src }: { src: string }) {
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full">
      {inView ? (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-zinc-900" />
      )}
    </div>
  );
}

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[heroSlideIdx];

  const whatsappUploadUrl = "https://wa.me/918148045030?text=Hi%20TamizhTech,%20I%20have%20design%20files%20(Gerber%20/%20STEP%20/%20DXF%20/%20STL)%20ready%20for%20manufacturing%20review.%20Attaching%20them%20here%20for%20a%20factory%20quote.";

  return (
    <section className="relative overflow-hidden bg-white hero-grid hero-gradient border-b border-border/40 pt-24 pb-12 md:pt-28 md:pb-14">
      {/* Background radial accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_100%_40%,rgba(255,106,0,0.06),transparent_70%)] pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[50%_50%] items-center gap-10 lg:gap-12">
          
          {/* ── LEFT COLUMN: Clean Startup Positioning ── */}
          <div className="flex flex-col justify-center text-left py-2 gap-5">
            
            {/* Main Headline */}
            <h1 className="font-extrabold text-[#002B66] font-heading tracking-[-0.025em] leading-[1.1] text-3xl sm:text-4xl lg:text-[2.7rem] xl:text-[2.95rem] max-w-2xl">
              PCB, 3D Printing, Laser Cutting &amp; Robotics{" "}
              <span className="text-accent">
                in Coimbatore, Tamil Nadu.
              </span>
            </h1>

            {/* Concise Subline */}
            <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed font-sans max-w-[520px]">
              We develop and manufacture electronics and robotics hardware—from PCB assembly and 3D printing to SS 304/316 laser cutting—for startups and builders across India.
            </p>

            {/* Motto Line */}
            <p className="text-xs font-semibold tracking-wide text-slate-600">
              Engineering Today. Innovating Tomorrow.
            </p>

            {/* Real CTAs: Primary Quote + WhatsApp Chat */}
            <div className="flex items-center gap-3.5 flex-wrap pt-1">
              <button
                type="button"
                onClick={() => {
                  trackMarketingEvent("quote_modal_open", { location: "hero" });
                  onOpenQuote();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center pl-6 pr-2 py-3 text-sm font-bold text-white bg-accent hover:bg-accent-hover rounded-full shadow-[0_4px_16px_rgba(255,106,0,0.25)] hover:shadow-[0_8px_24px_rgba(255,106,0,0.35)] active:scale-[0.98] transition-all group"
              >
                <span>Get a Manufacturing Quote</span>
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center ml-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-105 shrink-0">
                  <ArrowRight className="w-4 h-4 text-white" />
                </span>
              </button>

              <a
                href={whatsappUploadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMarketingEvent("whatsapp_click", { location: "hero" })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 rounded-full shadow-2xs hover:shadow-xs active:scale-[0.98] transition-all"
              >
                <FaWhatsapp className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Chat with us on WhatsApp</span>
              </a>
            </div>

            {/* Trust Row */}
            <div className="pt-4 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                </div>
                <div className="leading-tight">
                  <span className="text-xs font-black text-slate-900 block">5.0 on Google</span>
                  <span className="text-[10px] text-slate-500">Verified Reviews</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
                  <Truck className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <span className="text-xs font-black text-slate-900 block">Pan-India</span>
                  <span className="text-[10px] text-slate-500">Express Delivery</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <span className="text-xs font-black text-slate-900 block">15+ Partners</span>
                  <span className="text-[10px] text-slate-500">Industry & OEMs</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center text-accent shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <span className="text-xs font-black text-slate-900 block">In-House QA</span>
                  <span className="text-[10px] text-slate-500">Bench & Fit Testing</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Interactive Production Showcase Carousel ── */}
          <div className="relative w-full">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900 aspect-[16/11]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full h-full"
                >
                  {currentSlide.videoSrc ? (
                    <LazyVideo src={currentSlide.videoSrc} />
                  ) : (
                    <Image
                      src={currentSlide.image}
                      alt={currentSlide.imageAlt}
                      fill
                      className="object-cover"
                      priority
                    />
                  )}

                  {/* Gradient Overlay & Captions */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-8">
                    <span className="text-[10px] font-mono font-extrabold text-[#FF6A00] tracking-widest uppercase mb-1">
                      {currentSlide.badge}
                    </span>
                    <h3 style={{ color: "#FFFFFF" }} className="text-lg sm:text-xl md:text-2xl font-black font-heading leading-tight mb-1">
                      {currentSlide.title}
                    </h3>
                    <p style={{ color: "#E2E8F0" }} className="text-xs sm:text-sm leading-relaxed mb-4 max-w-lg">
                      {currentSlide.subtitle}
                    </p>

                    <div className="flex items-center gap-3">
                      {currentSlide.isExternal ? (
                        <a
                          href={currentSlide.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF6A00] hover:bg-[#E05300] text-white text-xs font-bold rounded-full transition-colors shadow-sm"
                        >
                          <span>{currentSlide.ctaText}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={currentSlide.href}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF6A00] hover:bg-[#E05300] text-white text-xs font-bold rounded-full transition-colors shadow-sm"
                        >
                          <span>{currentSlide.ctaText}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <button
                type="button"
                onClick={() => setHeroSlideIdx((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs border border-white/20 transition-all"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs border border-white/20 transition-all"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 right-6 z-20 flex items-center gap-1.5">
                {heroSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setHeroSlideIdx(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === heroSlideIdx ? "w-6 bg-[#FF6A00]" : "w-1.5 bg-white/40 hover:bg-white/70"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

