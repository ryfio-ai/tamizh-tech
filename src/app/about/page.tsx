import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Zap, Cpu, Factory, ShieldCheck, Printer, Scissors } from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";
import { TargetIcon, HeartIcon, AwardIcon, UsersIcon } from "@/components/ui/CustomIcons";
import TeamShowcase from "@/components/ui/team-showcase";

export const metadata: Metadata = {
  title: "About TamizhTech – Hardware Manufacturing, Coimbatore",
  description: "Coimbatore hardware manufacturing company building PCBs, 3D printed and laser-cut parts and robots for startups and industry since 2021.",
  alternates: {
    canonical: "https://www.tamizhtech.in/about",
  },
  openGraph: {
    title: "About TAMIZH TECH PRIVATE LIMITED – Hardware Manufacturing, Coimbatore",
    description: "Coimbatore electronics & robotics startup building PCBs, 3D printed and laser-cut parts and custom robotics hardware.",
    url: "https://www.tamizhtech.in/about",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About TAMIZH TECH PRIVATE LIMITED – Hardware Manufacturing, Coimbatore",
    description: "Coimbatore electronics & robotics startup building PCBs, 3D printed and laser-cut parts and custom robotics hardware.",
  },
};

const timeline = [
  { year: "2021", title: "Club Founded", desc: "Tamizh Robotics Club was established as a hardware tinkering collective in Coimbatore." },
  { year: "2022", title: "Competition Era", desc: "Began competitive participation and development of tournament-winning robotics platforms across Tamil Nadu." },
  { year: "2023", title: "In-House Prototyping", desc: "Expanded in-house electronics assembly, 3D printing, and mechanical fabrication." },
  { year: "2024", title: "Startup Foundation", desc: "TamizhTech operations established in Coimbatore on 22 October 2024." },
  { year: "2025", title: "B2B Manufacturing Expansion", desc: "Scaled turnkey PCB assembly, FDM/SLA 3D printing, and stainless steel fiber laser cutting for hardware startups and OEMs." },
  { year: "2026", title: "TAMIZH TECH PRIVATE LIMITED & TTRC.STORE", desc: "Incorporated as TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) and launched TTRC Store (ttrc.store) across India." },
];

const missionVision = [
  {
    icon: TargetIcon,
    title: "Our Mission",
    desc: "To help Indian startups and industries turn ideas into reliable, manufacturable hardware quickly, affordably and under one roof.",
    badge: "Purpose"
  },
  {
    icon: AwardIcon,
    title: "Our Vision",
    desc: "To become India's most trusted partner for robotics and electronics product manufacturing, powering the next generation of Made-in-India hardware.",
    badge: "Future"
  }
];

const coreValues = [
  {
    icon: Factory,
    title: "One-Roof Manufacturing",
    desc: "Electronics (PCBA), mechanical (3D printing), and sheet metal (laser cutting) under a single facility."
  },
  {
    icon: ShieldCheck,
    title: "Engineering Rigor",
    desc: "Quality testing, visual inspection, and dimensional verification before dispatch."
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    desc: "Rapid prototyping cycles designed to help hardware founders validate and ship faster."
  },
  {
    icon: HeartIcon,
    title: "Make in India",
    desc: "Indigenous engineering and manufacturing empowering local hardware supply chains."
  }
];

const galleryImages = [
  "/gallery/j14.jpg",
  "/gallery/j15.jpg",
  "/gallery/j16.jpg",
  "/gallery/j17.jpg",
  "/gallery/j18.jpg",
  "/gallery/1.JPEG",
  "/gallery/7.JPG",
  "/gallery/11.jpg",
];

const competitions = [
  { name: "RC Robo Race", desc: "Drift-tuned chassis and high-torque motors engineered for race track agility." },
  { name: "RC Robo Soccer", desc: "Precision omni-directional drive with striker mechanism for tournament play." },
  { name: "RC Robo War", desc: "High-impact combat robots with active spinners, lifters, and steel armor plating." },
  { name: "RC Robo Sumo", desc: "Heavy steel frame and magnetic drive bases designed for arena dominance." },
  { name: "Line Follower", desc: "PID-tuned microcontroller speedsters utilizing multi-sensor arrays (TTRC LF 6.0)." },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <PageHero
        title="Engineering What's Next."
        subtitle="An Indian robotics and hardware engineering company developing its own products and providing end-to-end engineering and manufacturing solutions from Coimbatore, Tamil Nadu."
        breadcrumbActive="About"
      />

      {/* Who We Are */}
      <section className="section bg-white py-24">
        <div className="container px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <SectionHeader tag="Who We Are" title="TAMIZH TECH PRIVATE LIMITED" highlight="Coimbatore" align="left" />
              <p className="mt-6 text-text-muted text-base md:text-lg leading-relaxed">
                TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) is a growing electronics and robotics startup headquartered in Coimbatore, Tamil Nadu. We design, develop, and manufacture electronics, mechanical parts, and robotics hardware for startups, OEMs, EV innovators, and builders across India.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  "Headquartered in Coimbatore, Tamil Nadu",
                  "Turnkey PCB Fabrication & Assembly (1–4 layer FR-4)",
                  "Precision 3D Printing (FDM & SLA; PLA, ABS, PETG, TPU)",
                  "Fiber Laser Cutting for Stainless Steel (SS 304 & SS 316 only)",
                  "Pan-India Dispatch with In-House Bench Testing"
                ].map(pt => (
                  <div key={pt} className="flex items-center gap-3 text-text-secondary">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-sm font-semibold">{pt}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-accent/5 border border-accent/20 rounded-2xl">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-accent text-white tracking-widest inline-block mb-3">
                  Made in Tamil Nadu
                </span>
                <h4 className="font-bold text-text-primary text-base tracking-wide uppercase mb-1">TAMIZH TECH PRIVATE LIMITED</h4>
                <p className="text-xs font-mono font-bold text-text-secondary mb-1">CIN: U28299TZ2026PTC041878</p>
                <p className="text-xs text-accent font-bold mb-4">Engineering What&apos;s Next.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-text-secondary">
                  <div>
                    <span className="text-text-muted text-xs block">Incorporated</span>
                    2026 (Origins: 2021)
                  </div>
                  <div>
                    <span className="text-text-muted text-xs block">Corporate Working Office</span>
                    Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam, Coimbatore, Tamil Nadu 641107
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-text-muted text-xs block">Registered Address</span>
                    DNo 14/34, Kalarpatti, Idappadi, Salem, Tamil Nadu, India, 637101
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-text-muted text-xs block">Manufacturing Mandate</span>
                    PCB Assembly, Precision 3D Printing, SS Laser Cutting & Robotics Hardware.
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.1}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg border border-border">
                <Image src="/office.png" alt="TamizhTech Robotics Workspace & Engineering Facility in Coimbatore" fill className="object-cover" priority />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section bg-subtle py-24 border-y border-border/30">
        <div className="container px-6">
          <AnimatedSection className="mb-14 text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">Our Foundation</span>
            <h2 className="text-3xl md:text-4xl font-heading font-black text-text-primary uppercase tracking-tight">
              Mission & Vision
            </h2>
            <p className="text-sm text-text-muted mt-3">
              Guiding our manufacturing commitments, product development, and customer partnerships.
            </p>
          </AnimatedSection>

          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {missionVision.map(({ icon: Icon, title, desc, badge }) => (
              <Card key={title} className="p-8 md:p-10 bg-white border border-border/80 rounded-2xl shadow-sm hover:shadow-xl hover:border-accent/40 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent border border-accent/20">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-slate-100 text-slate-700 rounded-full border border-slate-200">
                    {badge}
                  </span>
                </div>
                <h3 className="font-heading font-black text-2xl text-text-primary uppercase tracking-tight mb-4">
                  {title}
                </h3>
                <p className="text-text-secondary text-sm md:text-base leading-relaxed font-sans">
                  {desc}
                </p>
              </Card>
            ))}
          </div>

          {/* Core Values */}
          <AnimatedSection className="mb-10 text-center">
            <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-1">Principles</span>
            <h3 className="text-2xl md:text-3xl font-heading font-black text-text-primary uppercase tracking-tight">
              Our Manufacturing Principles
            </h3>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <Card className="h-full p-8 flex flex-col items-start hover:border-accent/40 shadow-sm hover:shadow-lg transition-all duration-300 bg-white rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6 border border-accent/20 shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-text-primary text-base mb-2 font-heading uppercase tracking-tight">{title}</h4>
                  <p className="text-xs text-text-secondary leading-relaxed font-sans">{desc}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline (Moved from Homepage) */}
      <section id="journey" className="section bg-white text-text-primary py-24 border-t border-border/30 scroll-mt-24">
        <div className="container px-6">
          <AnimatedSection className="mb-16">
            <SectionHeader 
              tag="Our Journey" 
              title="From Club to" 
              highlight="TAMIZH TECH PRIVATE LIMITED" 
              subtitle="The evolution of TAMIZH TECH PRIVATE LIMITED over the years."
            />
          </AnimatedSection>
          <div className="relative max-w-3xl mx-auto">
            {/* Center line with gradient glow */}
            <div className="absolute left-4 md:left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/50 to-zinc-200" />
            
            {timeline.map((item, i) => (
              <AnimatedSection 
                key={item.year} 
                delay={i * 0.15} 
                direction={i % 2 === 0 ? "left" : "right"} 
                className={`relative pl-10 md:pl-0 flex flex-col md:flex-row md:gap-8 mb-16 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className="w-full md:flex-1">
                  <div className={`bg-white border border-border p-6 rounded-2xl shadow-sm hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${i % 2 === 0 ? "md:text-right" : "text-left"}`}>
                    <span className="text-accent text-sm font-extrabold font-mono px-3 py-1 rounded-full bg-accent/5 border border-accent/10">{item.year}</span>
                    <h3 className="text-text-primary font-bold mt-3 mb-2 uppercase text-base tracking-tight">{item.title}</h3>
                    <p className="text-text-muted text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                {/* Pulsing indicator */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 w-5 h-5 rounded-full bg-white border-4 border-accent shadow-md z-10 flex items-center justify-center">
                  <span className="absolute w-2 h-2 rounded-full bg-accent animate-ping" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                </div>
                <div className="hidden md:block md:flex-1" />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Facility & Lab Gallery (Moved from Homepage) */}
      <section id="gallery" className="section bg-subtle py-24 border-t border-border/30 scroll-mt-24">
        <div className="container px-6">
          <AnimatedSection className="mb-12">
            <SectionHeader
              tag="Facility & Life"
              title="Inside Our"
              highlight="Manufacturing Unit"
              subtitle="PCB bring-up, 3D printing farm, laser cutting, and custom robot builds in Coimbatore."
            />
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((src, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-xl aspect-square border border-border bg-white shadow-xs group"
              >
                <Image
                  src={src}
                  alt={`TamizhTech facility and robotics manufacturing image ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <AnimatedSection className="mt-10 text-center">
            <Link href="/gallery">
              <Button variant="outline" className="font-bold">
                View Complete Gallery <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Robotics Platforms Manufactured In-House */}
      <section className="section bg-white py-24 border-t border-border/30">
        <div className="container px-6">
          <AnimatedSection className="mb-16">
            <SectionHeader
              tag="Proprietary Hardware"
              title="Robotics Platforms"
              highlight="Manufactured In-House"
              subtitle="Our team designs and fabricates competition-grade and autonomous robotic hardware in Coimbatore."
            />
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {competitions.map((comp, idx) => (
              <StaggerItem key={idx}>
                <Card className="flex flex-col justify-between h-full p-6 bg-white border border-border/60 hover:border-accent/40 shadow-sm hover:shadow-md transition-all duration-300">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-accent/5 flex items-center justify-center text-accent mb-4">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-text-primary text-base mb-2">{comp.name}</h3>
                    <p className="text-xs text-text-muted leading-relaxed">{comp.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/50 text-[10px] font-bold text-accent tracking-wider uppercase">
                    In-House Manufactured
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="section bg-subtle py-24 border-t border-border/30">
        <div className="container px-6">
          <AnimatedSection className="mb-12">
            <SectionHeader
              tag="Our People"
              title="Leadership & Engineering"
              highlight="Team"
              subtitle="Meet the core minds steering hardware design, embedded systems, and manufacturing at TamizhTech."
            />
          </AnimatedSection>
          <div className="bg-white border border-border/60 rounded-3xl p-6 sm:p-10 shadow-xs">
            <TeamShowcase />
          </div>
        </div>
      </section>

      {/* CTA - Final Manufacturing Pitch */}
      <section className="bg-white py-24 text-text-primary border-t border-border/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255, 107, 0,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="container relative z-10 px-6 max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-black font-heading tracking-tight mb-4 text-text-primary uppercase">
              Have a design? <span className="text-accent">Let&apos;s manufacture it.</span>
            </h2>
            <p className="text-text-secondary mb-10 max-w-md mx-auto leading-relaxed font-sans text-sm">
              Send your Gerber files, 3D CAD models, or DXF drawings for an immediate factory quotation from our Coimbatore facility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full justify-center text-sm font-bold text-white !bg-[#FF6B00] hover:!bg-[#E05E00] px-8 py-3.5 rounded-lg border-none shadow-lg shadow-orange-500/25 transition-all">
                  Get a Manufacturing Quote <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <a 
                href="https://wa.me/918148045030?text=Hi%20TamizhTech,%20I%20have%20design%20files%20ready%20for%20manufacturing%20review.%20Please%20share%20quotation%20details." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full sm:w-auto"
              >
                <Button variant="outline" size="lg" className="w-full justify-center text-sm font-bold text-text-primary border-border hover:bg-subtle px-8 py-3 rounded-lg">
                  WhatsApp Engineering Team
                </Button>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
