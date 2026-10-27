"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bot, Brain, Cpu, Network, Factory, Zap, FlaskConical, GraduationCap, Briefcase, Settings } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";
import { RoboticsIcon, AIIcon, DroneIcon, IoTIcon, EmbeddedIcon, AutomationIcon } from "@/components/ui/CustomIcons";

import { services } from "@/data/services";

const colorBadge: Record<string, string> = {
  blue: "bg-accent/5 text-accent", purple: "bg-accent/5 text-accent",
  sky: "bg-accent/5 text-accent", teal: "bg-accent/5 text-accent",
  orange: "bg-accent/5 text-accent", red: "bg-accent/5 text-accent",
  green: "bg-accent/5 text-accent", indigo: "bg-accent/5 text-accent",
  yellow: "bg-accent/5 text-accent", pink: "bg-accent/5 text-accent",
};

function getServiceIcon(id: string) {
  switch (id) {
    case "robotics": return RoboticsIcon;
    case "automation": return AutomationIcon;
    case "embedded": return EmbeddedIcon;
    case "iot": return IoTIcon;
    case "ai": return AIIcon;
    case "drone": return DroneIcon;
    case "stem": return FlaskConical;
    case "research": return Settings;
    case "training": return GraduationCap;
    case "consulting": return Briefcase;
    case "3d-printing": return Settings;
    case "laser-cutting": return Settings;
    case "pcb-services": return Cpu;
    default: return Bot;
  }
}

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <PageHero
        title="Quality-Focused Engineering Services"
        subtitle="Quality-focused engineering services with practical, competitive pricing. From 3D printing and stainless-steel laser cutting to PCB assembly and industrial automation, we focus on practical engineering quality without unnecessary complexity."
        breadcrumbActive="Services"
      />

      {/* Services Grid */}
      <section className="section bg-white py-24">
        <div className="container px-6">
          <div className="space-y-12">
            {services.map((svc, i) => {
              const Icon = getServiceIcon(svc.id);
              return (
                <AnimatedSection key={svc.id} delay={i * 0.05}>
                  <div id={svc.id} className="scroll-mt-24">
                    <Card className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} lg:items-center gap-0 overflow-hidden p-0 border border-slate-200/80 bg-white hover:border-accent/30 hover:shadow-[0_16px_36px_rgba(37,99,235,0.08)] transition-all duration-300 rounded-2xl group`}>
                      {/* 4:3 Aspect Ratio Image Container */}
                      <div className="relative w-full lg:w-[460px] xl:w-[500px] shrink-0 aspect-[4/3] overflow-hidden bg-slate-100">
                        <Image
                          src={svc.image}
                          alt={svc.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 500px"
                          priority={i < 2}
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none" />
                      </div>

                      {/* Content Details */}
                      <div className="flex-1 p-8 lg:p-10 flex flex-col justify-center">
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${colorBadge[svc.color] || "bg-accent/5 text-accent"} mb-4 w-fit`}>
                          <Icon className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase tracking-wide">{svc.title}</span>
                        </div>
                        <h2 className="text-2xl font-bold text-text-primary mb-3 font-heading group-hover:text-accent transition-colors">{svc.title}</h2>
                        <p className="text-text-muted mb-6 leading-relaxed text-sm lg:text-base">{svc.desc}</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                          {svc.features.map((f) => (
                            <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex items-center gap-3">
                          <Link href={svc.href}>
                            <Button variant="primary" size="sm" className="!bg-[#FF6B00] hover:!bg-[#e05e00] text-white font-bold rounded-lg text-xs px-5 py-2.5 shadow-sm">
                              Explore Service <ArrowRight className="w-3.5 h-3.5 ml-1" />
                            </Button>
                          </Link>
                          <Link href="/contact">
                            <Button variant="outline" size="sm" className="font-semibold text-xs border-border hover:bg-slate-50 px-5 py-2.5">
                              Contact Team
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </Card>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* PCB Fabrication & Assembly Service Showcase Section */}
      <section id="pcb-showcase" className="section bg-white py-24 border-t border-border/30 scroll-mt-24">
        <div className="container px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side: Real Video & Real Media Badges */}
            <AnimatedSection className="lg:col-span-6 relative aspect-video bg-black rounded-3xl overflow-hidden border border-border shadow-xl group">
              <video
                src="/pcb1.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none flex flex-col justify-end p-6 md:p-8">
                <span className="text-[10px] font-bold text-accent tracking-widest uppercase mb-1 block">
                  Verified Electronics Workshop
                </span>
                <h3 className="text-lg md:text-xl font-bold text-white font-heading">
                  Active SMT Soldering & PCBA Rework
                </h3>
                <p className="text-xs text-slate-300 mt-1 max-w-md hidden sm:block">
                  Precision fine-pitch component placement, reflow soldering, and bench brings-up in Coimbatore.
                </p>
              </div>
            </AnimatedSection>

            {/* Right side: Copy & WhatsApp Button */}
            <AnimatedSection className="lg:col-span-6 flex flex-col justify-center text-left" direction="right" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-700 text-xs font-bold tracking-wide uppercase mb-4 w-fit">
                <Cpu className="w-3.5 h-3.5 text-teal-600" />
                <span>Turnkey Electronics Engineering</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-text-primary mb-6 leading-tight font-heading">
                Turnkey PCB Fabrication & Assembly <br />
                <span className="text-accent underline decoration-2 decoration-accent/40 underline-offset-4">From Schematic to Hardware</span>
              </h2>
              <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-4">
                <strong>Turnkey PCB assembly</strong> is an end-to-end manufacturing service where a single provider manages every step—from design file review and BOM component sourcing to bare board fabrication, automated SMT/THT assembly, and comprehensive testing (AOI, X-ray, ICT). Available as Full Turnkey or Partial Turnkey (Consignment) in Coimbatore with Pan-India dispatch.
              </p>

              {/* Real Boards Gallery Strip */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[
                  { src: "/pcb.jpg", label: "Custom FR-4" },
                  { src: "/pcb3.jpg", label: "Bare vs PCBA" },
                  { src: "/pcb4.jpg", label: "20A ESC Driver" },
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

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "Full Turnkey & Partial Turnkey (Consignment)",
                  "Single Point of Contact & Lower Risk",
                  "BOM Sourcing from Authorized Distributors",
                  "1, 2 & 4 Layer FR-4 (Lead-Free HASL / ENIG)",
                  "Automated SMT & Through-Hole Soldering",
                  "AOI & Hardware Power Rail Bring-Up Testing"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/918148045030?text=Hi%20TamizhTech,%20I%20am%20interested%20in%20your%20Turnkey%20PCB%20Design%2C%20Fabrication%20%26%20Assembly%20Services.%20Please%20share%20quotation%20details."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button variant="primary" size="lg" className="w-full justify-center !bg-[#FF6A00] hover:!bg-[#E05300] text-white font-bold rounded-lg border-none px-8 py-3.5 shadow-md shadow-orange-500/20">
                    Order PCB via WhatsApp
                  </Button>
                </a>
                <Link href="/services/pcb-design-fabrication-assembly" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full justify-center border-border hover:bg-slate-50 font-bold rounded-lg px-8 py-3.5">
                    View PCB Service Details
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 3D Printing Service Showcase Section */}
      <section id="3d-printing-showcase" className="section bg-subtle py-24 border-t border-border/30 scroll-mt-24">
        <div className="container px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side: Video */}
            <AnimatedSection className="lg:col-span-6 relative aspect-video bg-black rounded-3xl overflow-hidden border border-border shadow-lg">
              <video
                src="/3d printing.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </AnimatedSection>

            {/* Right side: Copy & WhatsApp Button */}
            <AnimatedSection className="lg:col-span-6 flex flex-col justify-center text-left" direction="right" delay={0.1}>
              <span className="text-xs font-bold tracking-[0.15em] text-accent uppercase mb-4 block">
                Additive Manufacturing
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-text-primary mb-6 leading-tight font-heading">
                Functional Parts with Practical <br />
                <span className="text-accent underline decoration-2 decoration-accent/40 underline-offset-4">Engineering Value</span>
              </h2>
              <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-4">
                Quality-focused 3D printing for robotics, prototypes, and functional parts, with quotations based on actual part requirements. Engineered with dimensional fidelity for mechanical fitment and dependable real-world performance.
              </p>
              
              <div className="mb-6 p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-xs text-text-primary font-medium flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#FF6A00] text-white font-bold tracking-wide uppercase text-[10px]">
                  Available Materials
                </span>
                <span className="text-slate-800 font-semibold">
                  PLA &bull; PETG &bull; TPU (Flexible)
                </span>
              </div>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "Functional Prototypes & Miniatures",
                  "Custom Parts & Robotic Components",
                  "Available in PLA, PETG & TPU Materials",
                  "High Dimensional Accuracy for Mechanical Fits",
                  "Transparent Quotations by Part Geometry & Infill",
                  "Realistic Timelines Based on Geometry & Schedule"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/918148045030?text=Hi%20TamizhTech,%20I%20am%20interested%20in%20your%20High%20Quality%203D%20Printing%20Services%20(Prototypes%2FCustom%20Parts%2FRobotic%20Components%2FMiniatures%20in%20PLA%2C%20PETG%20or%20TPU).%20Please%20share%20pricing%20details."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button variant="primary" size="lg" className="w-full justify-center !bg-[#FF6A00] hover:!bg-[#E05300] text-white font-bold rounded-lg border-none px-8 py-3.5 shadow-md shadow-orange-500/20">
                    Order 3D Prints via WhatsApp
                  </Button>
                </a>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full justify-center border-border hover:bg-white hover:text-black font-bold rounded-lg px-8 py-3.5">
                    Get a Quote
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Laser Cutting Showcase Section - Stainless Steel (Not Wood) */}
      <section id="laser-cutting-showcase" className="section bg-white py-24 border-t border-border/30 scroll-mt-24">
        <div className="container px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side: Copy & Actions */}
            <AnimatedSection className="lg:col-span-6 flex flex-col justify-center text-left order-2 lg:order-1" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-bold tracking-wide uppercase mb-4 w-fit">
                <span>Precision Fiber Laser Cutting</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-text-primary mb-6 leading-tight font-heading">
                Stainless Steel Laser Cutting <br />
                <span className="text-accent underline decoration-2 decoration-accent/40 underline-offset-4">Engineered for Metal (Not Wood)</span>
              </h2>
              <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-4">
                We specialize strictly in <span className="text-text-primary font-bold">Stainless Steel (SS 304 & SS 316)</span> and precision sheet metal laser cutting — <span className="text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-200">not wood or MDF</span>. Engineered for heavy-duty combat bot chassis, custom brackets, motor mounts, industrial panels, and tight-tolerance mechanical assemblies.
              </p>

              <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-text-primary space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#FF6A00]" />
                  <span>Specialized Stainless Steel Capabilities</span>
                </div>
                <p className="text-text-muted leading-relaxed">
                  Burr-free clean edge quality with tight mechanical tolerances. Direct processing from DXF, DWG, and STEP CAD files with nesting optimization to minimize metal scrap.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "Stainless Steel SS 304 & SS 316 Sheet Cutting",
                  "Dedicated Metal Laser Cutting (Not Wood)",
                  "Custom Robot Chassis Panels & Brackets",
                  "Clean, Burr-Free Edges & High Accuracy",
                  "DXF / DWG / 2D CAD Nesting Optimization",
                  "Competitive Direct Coimbatore Quotations"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/918148045030?text=Hi%20TamizhTech,%20I%20am%20looking%20for%20Stainless%20Steel%20Laser%20Cutting%20services%20(Not%20wood).%20Can%20you%20share%20pricing%20and%20turnaround%20time%20for%20SS%20parts?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button variant="primary" size="lg" className="w-full justify-center !bg-[#FF6A00] hover:!bg-[#E05300] text-white font-bold rounded-lg border-none px-8 py-3.5 shadow-md shadow-orange-500/20">
                    Order SS Laser Cutting via WhatsApp
                  </Button>
                </a>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full justify-center border-border hover:bg-white hover:text-black font-bold rounded-lg px-8 py-3.5">
                    Request Metal Quote
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            {/* Right side: Video Showcase */}
            <AnimatedSection className="lg:col-span-6 relative aspect-video bg-black rounded-3xl overflow-hidden border border-border shadow-xl order-1 lg:order-2" direction="left">
              <video
                src="/laser-cutting.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none flex flex-col justify-end p-6 md:p-8">
                <div className="inline-block px-3 py-1 rounded-md bg-[#FF6A00] text-white text-xs font-bold uppercase tracking-wider mb-2 w-fit">
                  Metal Laser Fabrication
                </div>
                <h3 className="text-xl font-bold text-white mb-1">High-Precision Stainless Steel Sheet Cutting</h3>
                <p className="text-xs text-white/80">
                  Custom robot chassis, high-strength brackets, and precision industrial sheet metal parts fabricated in Coimbatore.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* PCB Design, Fabrication & Assembly Showcase Section */}
      <section id="pcb-services-showcase" className="section bg-subtle py-24 border-t border-border/30 scroll-mt-24">
        <div className="container px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side: Image Showcase */}
            <AnimatedSection className="lg:col-span-6 relative aspect-4/3 sm:aspect-video lg:aspect-4/3 rounded-3xl overflow-hidden border border-border shadow-lg bg-slate-900 group">
              <Image
                src="/service/pcb-services.png"
                alt="Turnkey PCB design, fabrication and SMT assembly in Coimbatore"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none flex flex-col justify-end p-6 md:p-8">
                <div className="inline-block px-3 py-1 rounded-md bg-[#FF6A00] text-white text-xs font-bold uppercase tracking-wider mb-2 w-fit">
                  Turnkey Electronics Engineering
                </div>
                <h3 className="text-xl font-bold text-white mb-1">From Schematic to Assembled Hardware</h3>
                <p className="text-xs text-white/80">
                  Custom multi-layer PCB layout, bare-board fabrication, SMT stencil reflow assembly, and power rail testing in Coimbatore.
                </p>
              </div>
            </AnimatedSection>

            {/* Right side: Copy & CTAs */}
            <AnimatedSection className="lg:col-span-6 flex flex-col justify-center text-left" direction="right" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-700 text-xs font-bold tracking-wide uppercase mb-4 w-fit">
                <span>PCB Engineering & PCBA</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-text-primary mb-6 leading-tight font-heading">
                Turnkey PCB Design, Fabrication <br />
                <span className="text-accent underline decoration-2 decoration-accent/40 underline-offset-4">& Assembly in Coimbatore</span>
              </h2>
              <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-4">
                Single-source electronics development eliminating multi-vendor bottlenecks. Whether you refer to it colloquially as &apos;PCB printing&apos; or industrial electronics manufacturing, we provide end-to-end schematic capture, 1 to 4 layer routing, DFM verification, rapid prototyping, and automated SMT assembly.
              </p>

              <div className="mb-6 p-4 rounded-xl bg-white border border-slate-200 text-xs text-text-primary space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#FF6A00]" />
                  <span>PCB Size, Layers & Engineering Capabilities</span>
                </div>
                <p className="text-text-muted leading-relaxed">
                  Support for compact sensor nodes (25mm × 35mm) up to large industrial controllers (400mm × 500mm). 1, 2, and 4 layers in FR-4 with Lead-Free HASL or ENIG gold finishes, IPC-compliant trace spacing, and 2 oz copper options.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "1, 2 & 4 Layer Multi-Layer PCB Layout",
                  "Turnkey SMT & Through-Hole Assembly (PCBA)",
                  "Design Rule Checks (DRC & DFM Verification)",
                  "Component Sourcing with Verified BOMs",
                  "Hardware Bench Testing & Bring-Up in Coimbatore",
                  "15+ Published In-Depth Technical Engineering Guides"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services/pcb-design-fabrication-assembly" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full justify-center !bg-[#FF6A00] hover:!bg-[#E05300] text-white font-bold rounded-lg border-none px-8 py-3.5 shadow-md shadow-orange-500/20">
                    Explore PCB Services <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </Link>
                <Link href="/blog/pcb-engineering" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full justify-center border-border hover:bg-white text-text-primary font-bold rounded-lg px-8 py-3.5">
                    Read PCB Guides (15)
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA - Clean Orange + White Brand Theme */}
      <section className="bg-white py-24 text-text-primary border-t border-border/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="container relative z-10 px-6 max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-black font-heading tracking-tight mb-4 text-text-primary uppercase">
              Need a custom solution?
            </h2>
            <p className="text-text-secondary mb-10 max-w-md mx-auto leading-relaxed font-sans text-sm">
              Every project is unique. Let&apos;s discuss your requirements and build something extraordinary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full justify-center text-sm font-bold text-white !bg-[#FF6A00] hover:!bg-[#E05300] px-8 py-3.5 rounded-lg border-none shadow-lg shadow-orange-500/25 transition-all">
                  Contact Our Team <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link href="/products" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full justify-center text-sm font-bold text-text-primary border-border hover:bg-subtle px-8 py-3 rounded-lg">
                  Explore Products
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
