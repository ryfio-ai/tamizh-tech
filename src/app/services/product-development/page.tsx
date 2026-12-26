import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Printer, Scissors, Layers, ShieldCheck, Truck, FileCode } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Hardware Product Development & Prototyping India",
  description:
    "End-to-end hardware product development and rapid prototyping in India. Schematic, PCB, firmware, 3D printing, SS304/316 fabrication and low-volume pilot runs from Coimbatore.",
  alternates: {
    canonical: "https://www.tamizhtech.in/services/product-development",
  },
  openGraph: {
    title: "Hardware Product Development & Prototyping India | Tamizh Tech",
    description:
      "End-to-end electronics and robotics hardware product development and rapid prototyping from Coimbatore, Tamil Nadu, India.",
    url: "https://www.tamizhtech.in/services/product-development",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Hardware Product Development and Prototyping India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hardware Product Development & Prototyping India | Tamizh Tech",
    description: "Concept-to-pilot robotics and electronics hardware product development from Coimbatore, India.",
    images: ["/logo/banner.png"],
  },
};

const stages = [
  {
    step: "01",
    title: "Architecture & Design Review",
    desc: "We align electrical schematics, BOM components, mechanical constraints, and Design for Manufacturability (DFM) before tooling or board runs.",
  },
  {
    step: "02",
    title: "PCB Layout & Sourcing",
    desc: "Multi-layer FR-4 PCB design, Gerber validation, and authentic component procurement for turnkey assembly.",
  },
  {
    step: "03",
    title: "Mechanical Enclosures & Chassis",
    desc: "Rapid FDM/SLA 3D printing in PLA, ABS, PETG, TPU alongside CNC fiber laser cutting strictly for SS 304 & SS 316 stainless steel.",
  },
  {
    step: "04",
    title: "Firmware & Bench Bring-Up",
    desc: "Embedded firmware integration, power rail validation, motor driver tuning, and hardware continuity testing.",
  },
  {
    step: "05",
    title: "Prototype to Pilot Batch",
    desc: "Seamless scaling from single engineering validation prototypes to low-volume pilot runs and commercial batch production.",
  },
  {
    step: "06",
    title: "QA & Pan-India Dispatch",
    desc: "Electrostatic discharge (ESD) shielded packaging, final fitment verification, and tracked express dispatch across India.",
  },
];

export default function ProductDevelopmentPage() {
  const breadcrumbItems = [
    { name: "Home", url: "https://www.tamizhtech.in" },
    { name: "Services", url: "https://www.tamizhtech.in/services" },
    { name: "Product Development", url: "https://www.tamizhtech.in/services/product-development" },
  ];

  return (
    <div className="bg-white min-h-screen text-text-primary">
      <BreadcrumbSchema items={breadcrumbItems} />

      <PageHero
        title="Idea-to-Hardware Product Development"
        subtitle="Electronics design, firmware, 3D-printed enclosures, stainless steel frames, and assembly under one roof in Coimbatore."
        breadcrumbActive="Product Development"
      />

      {/* 6-Stage Roadmap */}
      <section className="py-20 bg-white">
        <div className="container px-6 max-w-6xl mx-auto">
          <AnimatedSection className="mb-14">
            <SectionHeader
              tag="Single-Roof Execution"
              title="Concept to"
              highlight="Production Roadmap"
              subtitle="Eliminate fragmented vendor delays by building electronics, mechanical hardware, and assembly with one accountable startup team."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stages.map((st, idx) => (
              <AnimatedSection key={st.step} delay={idx * 0.06}>
                <Card className="p-7 h-full border border-slate-200 hover:border-accent/40 transition-all rounded-2xl bg-subtle/40">
                  <div className="text-xs font-mono font-black text-accent uppercase tracking-widest mb-3">
                    Stage {st.step}
                  </div>
                  <h2 className="text-xl font-black text-[#002B66] font-heading mb-2.5">
                    {st.title}
                  </h2>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {st.desc}
                  </p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Core Fabrication Stack */}
      <section className="py-20 bg-subtle border-t border-border/50">
        <div className="container px-6 max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <SectionHeader
              tag="Integrated Capabilities"
              title="Three Pillars Supporting"
              highlight="Your Product Launch"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 bg-white border border-slate-200 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-[#002B66] font-heading mb-2">
                Turnkey PCB Assembly
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">
                1, 2, and 4-layer FR-4 fabrication, schematic design, SMT/THT assembly, and testing.
              </p>
              <Link href="/services/pcb-design-fabrication-assembly" className="text-xs font-bold text-accent hover:underline">
                View PCB Service →
              </Link>
            </Card>

            <Card className="p-8 bg-white border border-slate-200 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5">
                <Printer className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-[#002B66] font-heading mb-2">
                3D Printed Enclosures
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">
                FDM &amp; SLA functional housings and fixtures in PLA, ABS, PETG, and flexible TPU.
              </p>
              <Link href="/services/3d-printing" className="text-xs font-bold text-accent hover:underline">
                View 3D Printing →
              </Link>
            </Card>

            <Card className="p-8 bg-white border border-slate-200 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5">
                <Scissors className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-[#002B66] font-heading mb-2">
                SS 304/316 Structural Metal
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">
                Dedicated CNC fiber laser cutting strictly for stainless steel brackets, mounts, and frames.
              </p>
              <Link href="/services/laser-cutting" className="text-xs font-bold text-accent hover:underline">
                View Laser Cutting →
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-[#002B66] via-[#0A1F44] to-[#0F1115] text-white text-center">
        <div className="container px-6 max-w-3xl mx-auto">
          <h2 style={{ color: "#FFFFFF" }} className="text-3xl sm:text-4xl font-black font-heading mb-4">
            Have a Product Idea or Prototype Files?
          </h2>
          <p style={{ color: "#E2E8F0" }} className="text-base leading-relaxed mb-8">
            Upload your Gerber, STEP, STL, or DXF files via our quote form or connect with our Coimbatore engineering desk.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button variant="primary" size="lg" className="!bg-[#FF6B00] hover:!bg-[#E05E00] text-white font-bold px-8 py-4 rounded-full">
                Request Engineering Quote <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <a
              href="https://wa.me/918148045030?text=Hi%20TAMIZH%20TECH%20PRIVATE%20LIMITED%2C%20I%20would%20like%20to%20discuss%20a%20hardware%20product%20development%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
            >
              <FaWhatsapp className="w-4 h-4 text-accent" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
