"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Cpu, Printer, Scissors, Play } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

function PosterVideo({
  src,
  poster,
  posterAlt,
  playLabel,
}: {
  src: string;
  poster: string;
  posterAlt: string;
  playLabel: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        src={src}
        autoPlay
        loop
        muted
        controls
        playsInline
        preload="none"
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={playLabel}
      className="relative w-full h-full block group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-inset"
    >
      <Image
        src={poster}
        alt={posterAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
        <span className="w-14 h-14 rounded-full bg-[#FF6B00] group-hover:bg-[#E05E00] text-white shadow-lg flex items-center justify-center transition-transform group-hover:scale-105">
          <Play className="w-6 h-6 ml-0.5 fill-white" />
        </span>
      </span>
    </button>
  );
}

export function CoreServicesSection() {
  return (
    <div className="flex flex-col">
      {/* ── Section Header ── */}
      <section className="bg-white pt-20 pb-8 border-t border-border/30">
        <div className="container px-6 max-w-5xl mx-auto text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-[#FF6B00] text-xs font-bold tracking-wider uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
              <span>Core Manufacturing Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight text-text-primary uppercase leading-tight">
              Three Pillars of Hardware Prototyping &{" "}
              <span className="text-accent underline decoration-4 decoration-accent/25 underline-offset-4">
                Batch Production
              </span>
            </h2>
            <p className="mt-4 text-base text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Electronics assembly, precision additive manufacturing, and stainless steel fiber laser cutting manufactured in-house at our facility in Coimbatore.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Service 1: Turnkey PCB Fabrication & Assembly ── */}
      <section id="pcb" className="section bg-white py-20 border-t border-border/30 scroll-mt-20">
        <div className="container px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side: Video Frame */}
            <AnimatedSection className="lg:col-span-6 relative" direction="left">
              <div className="p-2 sm:p-2.5 rounded-[2rem] bg-slate-100/90 ring-1 ring-slate-200/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
                <div className="relative aspect-video bg-black rounded-[calc(2rem-0.5rem)] overflow-hidden border border-slate-200/60 group">
                  <PosterVideo
                    src="/pcb1.mp4"
                    poster="/pcb.jpg"
                    posterAlt="Turnkey PCB fabrication and SMT assembly facility in Coimbatore"
                    playLabel="Play PCB assembly demonstration video"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none flex flex-col justify-end p-5 md:p-6">
                    <span className="text-[10px] font-bold text-[#FF6B00] tracking-widest uppercase mb-1 block">
                      TAMIZHTECH ELECTRONICS FACILITY • COIMBATORE
                    </span>
                    <h3 style={{ color: "#FFFFFF" }} className="text-base sm:text-lg font-bold font-heading">
                      Active SMT Soldering &amp; Bench Testing
                    </h3>
                    <p style={{ color: "#E2E8F0" }} className="text-xs mt-0.5 hidden sm:block">
                      1–4 layer FR-4 bare board fabrication, fine-pitch placement, and power rail bring-up in Coimbatore.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Right side: Copy & Details */}
            <AnimatedSection className="lg:col-span-6 flex flex-col justify-center text-left" direction="right" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-[#FF6B00] text-xs font-bold tracking-wide uppercase mb-3 w-fit">
                <Cpu className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Turnkey Electronics Engineering</span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-text-primary mb-4 leading-tight font-heading">
                Turnkey PCB Fabrication & Assembly <br />
                <span className="text-accent underline decoration-2 decoration-accent/40 underline-offset-4">
                  From Schematic to Populated Board Under One Roof
                </span>
              </h3>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-4">
                <strong>Turnkey PCB assembly</strong> is an end-to-end manufacturing service where a single provider manages every step—from design file review and BOM component sourcing to bare board fabrication, SMT/THT assembly, and rigorous visual and electrical continuity testing. Available as Full Turnkey or Partial Turnkey (Consignment) in Coimbatore with Pan-India dispatch.
              </p>

              {/* Real Boards Gallery Strip */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[
                  { src: "/pcb.jpg", label: "Custom FR-4" },
                  { src: "/pcb3.jpg", label: "Bare vs PCBA" },
                  { src: "/pcb4.jpg", label: "ESC Driver" },
                  { src: "/pcb5.jpg", label: "SMT Rework Lab" },
                ].map((item, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200/80 bg-slate-100 group/img">
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      className="object-cover group-hover/img:scale-110 transition-transform duration-300"
                      sizes="(max-width: 768px) 25vw, 120px"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-black/70 p-1 text-[9px] font-bold text-white text-center truncate">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Technical Specifications Matrix */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-2">Technical Specifications</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div><span className="text-slate-500 block text-[10px]">Layers</span>1, 2 & 4-Layer FR-4</div>
                  <div><span className="text-slate-500 block text-[10px]">Assembly</span>Automated SMT + Through-Hole</div>
                  <div><span className="text-slate-500 block text-[10px]">Components</span>Fine-Pitch QFP / SMD &amp; THT</div>
                  <div><span className="text-slate-500 block text-[10px]">Finish</span>Lead-Free HASL / ENIG</div>
                  <div><span className="text-slate-500 block text-[10px]">Testing</span>Visual, AOI &amp; Power-Rail QA</div>
                  <div><span className="text-slate-500 block text-[10px]">Accepted Files</span>Gerber RS-274X, BOM, CPL (XY)</div>
                </div>
              </div>

              {/* Two CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/918148045030?text=Hi%20TamizhTech,%20I%20am%20interested%20in%20your%20Turnkey%20PCB%20Fabrication%20%26%20Assembly%20Services.%20Sharing%20my%20Gerber%20and%20BOM%20files%20for%20a%20quotation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-accent hover:bg-accent-hover rounded-full shadow-sm hover:shadow-md transition-all">
                    <FaWhatsapp className="w-4 h-4" />
                    <span>Get Quote via WhatsApp</span>
                  </button>
                </a>
                <Link href="/services/pcb-design-fabrication-assembly" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-full shadow-2xs hover:shadow-xs transition-all">
                    <span>View PCB Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-700" />
                  </button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Service 2: High-Precision 3D Printing ── */}
      <section id="3d-printing" className="section bg-subtle py-20 border-t border-border/30 scroll-mt-20">
        <div className="container px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side: Copy & Specifications */}
            <AnimatedSection className="lg:col-span-6 flex flex-col justify-center text-left order-2 lg:order-1" direction="left" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-[#FF6B00] text-xs font-bold tracking-wide uppercase mb-3 w-fit">
                <Printer className="w-3.5 h-3.5" />
                <span>Additive Manufacturing</span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-text-primary mb-4 leading-tight font-heading">
                High-Precision 3D Printing (FDM + SLA) <br />
                <span className="text-accent underline decoration-2 decoration-accent/40 underline-offset-4">
                  Functional Engineering Prototypes to Batch Runs
                </span>
              </h3>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-4">
                Quality-focused 3D printing for robotics, electronics enclosures, mechanical brackets, and functional fitment parts. Quotations are calculated transparently based on geometry, infill, and material weight with realistic dispatch timelines.
              </p>

              {/* Technical Specifications Matrix */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-2xs">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-2">Technical Specifications</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div><span className="text-slate-500 block text-[10px]">Technologies</span>FDM & High-Resolution SLA</div>
                  <div><span className="text-slate-500 block text-[10px]">Materials</span>PLA, ABS, PETG, TPU (Flexible)</div>
                  <div><span className="text-slate-500 block text-[10px]">Applications</span>Robot chassis, arms, enclosures</div>
                  <div><span className="text-slate-500 block text-[10px]">Accepted Files</span>STL, STEP, OBJ, 3MF</div>
                  <div><span className="text-slate-500 block text-[10px]">Precision</span>High dimensional repeatability</div>
                  <div><span className="text-slate-500 block text-[10px]">Batch Capacity</span>1 prototype to volume runs</div>
                </div>
              </div>

              {/* Two CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/918148045030?text=Hi%20TamizhTech,%20I%20am%20interested%20in%20your%203D%20Printing%20Services.%20Sharing%20my%20STL%20/%20STEP%20file%20for%20a%20quotation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-accent hover:bg-accent-hover rounded-full shadow-sm hover:shadow-md transition-all">
                    <FaWhatsapp className="w-4 h-4" />
                    <span>Get Quote via WhatsApp</span>
                  </button>
                </a>
                <Link href="/services/3d-printing" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-full shadow-2xs hover:shadow-xs transition-all">
                    <span>View 3D Printing Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-700" />
                  </button>
                </Link>
              </div>
            </AnimatedSection>

            {/* Right side: Video Frame */}
            <AnimatedSection className="lg:col-span-6 relative order-1 lg:order-2" direction="right">
              <div className="p-2 sm:p-2.5 rounded-[2rem] bg-white ring-1 ring-slate-200/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
                <div className="relative aspect-video bg-black rounded-[calc(2rem-0.5rem)] overflow-hidden border border-slate-200/60">
                  <PosterVideo
                    src="/3d printing.mp4"
                    poster="/service/3d-printing-services.png"
                    posterAlt="FDM and SLA 3D printing services in Coimbatore"
                    playLabel="Play 3D printing demonstration video"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Service 3: Stainless Steel Laser Cutting ── */}
      <section id="laser-cutting" className="section bg-white py-20 border-t border-border/30 scroll-mt-20">
        <div className="container px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side: Video Frame */}
            <AnimatedSection className="lg:col-span-6 relative" direction="left">
              <div className="p-2 sm:p-2.5 rounded-[2rem] bg-slate-100/90 ring-1 ring-slate-200/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
                <div className="relative aspect-video bg-black rounded-[calc(2rem-0.5rem)] overflow-hidden border border-slate-200/60">
                  <PosterVideo
                    src="/laser-cutting.mp4"
                    poster="/service/laser-cutting.png"
                    posterAlt="Stainless steel SS 304 and SS 316 fiber laser cutting in Coimbatore"
                    playLabel="Play stainless steel laser cutting demonstration video"
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Right side: Copy & Specifications */}
            <AnimatedSection className="lg:col-span-6 flex flex-col justify-center text-left" direction="right" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-[#FF6B00] text-xs font-bold tracking-wide uppercase mb-3 w-fit">
                <Scissors className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Precision Fiber Sheet Metal Cutting</span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-text-primary mb-4 leading-tight font-heading">
                Stainless Steel Laser Cutting <br />
                <span className="text-accent underline decoration-2 decoration-accent/40 underline-offset-4">
                  Engineered Strictly for Metal — SS 304 & SS 316
                </span>
              </h3>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-4">
                We specialize strictly in <span className="text-text-primary font-bold">Stainless Steel (SS 304 & SS 316)</span> fiber laser cutting (<span className="text-[#FF6B00] font-bold bg-[#FF6B00]/10 px-2 py-0.5 rounded border border-[#FF6B00]/25">strictly metal, not wood, MDF, or acrylic</span>). Engineered for heavy-duty combat bot chassis, custom brackets, motor mounts, enclosures, and tight-tolerance mechanical assemblies.
              </p>

              {/* Technical Specifications Matrix */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-2">Technical Specifications</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div><span className="text-slate-500 block text-[10px]">Materials</span>SS 304 & SS 316 Only</div>
                  <div><span className="text-slate-500 block text-[10px]">Material Scope</span>Sheet &amp; plate stainless steel</div>
                  <div><span className="text-slate-500 block text-[10px]">Edge Quality</span>Burr-free tight slot fits</div>
                  <div><span className="text-slate-500 block text-[10px]">Exclusion</span>Strictly Metal — No Wood / MDF</div>
                  <div><span className="text-slate-500 block text-[10px]">Accepted Files</span>DXF, DWG, 2D Vector CAD</div>
                  <div><span className="text-slate-500 block text-[10px]">Nesting</span>Automated nesting optimization</div>
                </div>
              </div>

              {/* Two CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/918148045030?text=Hi%20TamizhTech,%20I%20am%20looking%20for%20Stainless%20Steel%20Laser%20Cutting%20services%20(Not%20wood).%20Sharing%20my%20DXF%20/%20DWG%20file%20for%20a%20quotation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-accent hover:bg-accent-hover rounded-full shadow-sm hover:shadow-md transition-all">
                    <FaWhatsapp className="w-4 h-4" />
                    <span>Get Quote via WhatsApp</span>
                  </button>
                </a>
                <Link href="/services/laser-cutting" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-full shadow-2xs hover:shadow-xs transition-all">
                    <span>View Laser Cutting Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-700" />
                  </button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}

