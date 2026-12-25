import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, FileCheck, Layers, ShieldCheck, Truck, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "PCB Assembly & Fabrication Tamil Nadu | Tamizh Tech",
  description:
    "Turnkey 1–4 layer FR-4 PCB fabrication and SMT/THT assembly from Coimbatore for Tamil Nadu. HASL/ENIG finish, no prototype MOQ, and Pan-India dispatch.",
  alternates: {
    canonical: "https://www.tamizhtech.in/pcb-assembly-tamil-nadu",
  },
  openGraph: {
    title: "PCB Assembly & Fabrication Tamil Nadu | Tamizh Tech",
    description:
      "Turnkey 1–4 layer FR-4 PCB fabrication and SMT/THT assembly from Coimbatore, serving Chennai, Hosur, Salem, Erode, Madurai, and Trichy.",
    url: "https://www.tamizhtech.in/pcb-assembly-tamil-nadu",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/pcb.jpg", width: 1200, height: 630, alt: "PCB Assembly and Fabrication Tamil Nadu" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PCB Assembly & Fabrication Tamil Nadu | Tamizh Tech",
    description:
      "1–4 layer FR-4 PCB fabrication, SMT/THT assembly, and prototype PCBA serving Tamil Nadu from Coimbatore.",
    images: ["/pcb.jpg"],
  },
};

const capabilities = [
  {
    label: "Supported Layers & Substrate",
    value: "1-Layer, 2-Layer & 4-Layer FR-4 glass epoxy (up to 400mm × 500mm)",
  },
  {
    label: "Surface Finishes",
    value: "Lead-Free HASL & ENIG (Electroless Nickel Immersion Gold)",
  },
  {
    label: "DRC Design Rules",
    value: "Trace width & clearance ≥ 6 mil (0.15mm), min drill 0.3mm, annular ring ≥ 0.15mm",
  },
  {
    label: "SMT & THT Packages",
    value: "Surface-mount down to 0402, fine-pitch QFNs, plus THT headers, relays & screw terminals",
  },
  {
    label: "Minimum Order Quantity",
    value: "No MOQ for rapid prototypes (1+ boards) scaling to 10–100+ unit pilot batches",
  },
  {
    label: "Typical Lead Times",
    value: "Bare PCB fabrication: 5–8 working days · Turnkey PCBA assembly: 8–12 working days",
  },
];

const workflows = [
  {
    title: "Bare Board Fabrication",
    desc: "Photolithographic imaging, copper etching, via plating, solder mask (Green, Matte Black, Purple, Blue, Red), silkscreen legend, CNC outline routing, and 100% flying-probe electrical continuity check.",
  },
  {
    title: "Full Turnkey & Consigned PCBA",
    desc: "Choose Full Turnkey sourcing from authorized distributors (Mouser, Element14, DigiKey, LCSC) or Consigned assembly where you supply proprietary ICs and we mount all passives and connectors.",
  },
  {
    title: "DFM Review & Bench Bring-Up",
    desc: "Every Gerber RS-274X / ODB++ archive and Excellon drill file undergoes automated DRC and manual DFM checks before fabrication, followed by optical inspection and DC power rail bring-up before dispatch.",
  },
];

const faqs = [
  {
    q: "What is the turnaround time for PCB fabrication and assembly in Tamil Nadu?",
    a: "Bare FR-4 circuit board fabrication typically takes 5 to 8 working days, and full turnkey PCB assembly (PCBA) takes 8 to 12 working days depending on component availability. Quotes and file DFM checks are shared within 2 to 4 business hours of receiving your files.",
  },
  {
    q: "What files should I send for a PCB assembly quote?",
    a: "Upload RS-274X Gerber layer files, Excellon NC Drill files (.DRL/.TXT), a Bill of Materials (BOM in .csv or .xlsx with manufacturer part numbers), and a Pick-and-Place (Centroid / CPL) CSV file via our quote form.",
  },
  {
    q: "Do you ship assembled PCBs outside Coimbatore across Tamil Nadu?",
    a: "Yes. Every board is packed in anti-static ESD shielding and dispatched directly from our Kurumbapalayam, Coimbatore facility to Chennai, Hosur, Madurai, Trichy, Salem, Tirupur, Erode, and Pan-India.",
  },
  {
    q: "Can TAMIZH TECH PRIVATE LIMITED also print enclosures or laser-cut brackets alongside the PCB?",
    a: "Yes. Under one roof in Coimbatore we combine PCB assembly with FDM/SLA 3D printing (PLA, ABS, PETG, TPU) for enclosures and CNC fiber laser cutting strictly for Stainless Steel (SS 304 & SS 316) brackets and chassis.",
  },
];

export default function PcbAssemblyTamilNaduPage() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "PCB Assembly & Fabrication in Tamil Nadu",
      serviceType: "Turnkey PCB Design, Bare Board Fabrication & SMT/THT Assembly (PCBA)",
      description:
        "Turnkey 1–4 layer FR-4 PCB fabrication and SMT/THT assembly from TAMIZH TECH PRIVATE LIMITED in Coimbatore, serving hardware startups and industrial teams across Tamil Nadu.",
      provider: {
        "@type": "LocalBusiness",
        name: "TAMIZH TECH PRIVATE LIMITED",
        image: "https://www.tamizhtech.in/logo/TTRC LOGO.png",
        telephone: "+91 81480 45030",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Thiruchendur Gdn Rd, Kurumbapalayam",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641107",
          addressCountry: "IN",
        },
        url: "https://www.tamizhtech.in/pcb-assembly-tamil-nadu",
      },
      areaServed: [
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "City", name: "Coimbatore" },
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Hosur" },
        { "@type": "City", name: "Salem" },
        { "@type": "City", name: "Madurai" },
        { "@type": "City", name: "Tiruchirappalli" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.tamizhtech.in" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.tamizhtech.in/services" },
        {
          "@type": "ListItem",
          position: 3,
          name: "PCB Assembly Tamil Nadu",
          item: "https://www.tamizhtech.in/pcb-assembly-tamil-nadu",
        },
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <PageHero
        title="PCB Assembly & Fabrication in Tamil Nadu"
        subtitle="TAMIZH TECH PRIVATE LIMITED in Coimbatore designs, fabricates, and assembles 1 to 4 layer FR-4 PCBs—from 1 prototype board to pilot production batches—with ESD-safe dispatch across Tamil Nadu and India."
        breadcrumbActive="PCB Assembly Tamil Nadu"
      />

      {/* Answer-First Engineering Summary */}
      <section className="py-16 bg-subtle border-b border-border/50">
        <div className="container px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 bg-white border border-slate-200 rounded-2xl">
              <Clock className="w-6 h-6 text-accent mb-3" />
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">Lead Time</div>
              <div className="text-lg font-black text-[#002B66]">5–8 Days Bare · 8–12 Days PCBA</div>
              <p className="text-xs text-text-secondary mt-1.5">Evaluated on Gerber, BOM &amp; component availability with quotes in 2–4 business hours.</p>
            </Card>
            <Card className="p-6 bg-white border border-slate-200 rounded-2xl">
              <Layers className="w-6 h-6 text-accent mb-3" />
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">No Prototype MOQ</div>
              <div className="text-lg font-black text-[#002B66]">1 Prototype to Pilot Batches</div>
              <p className="text-xs text-text-secondary mt-1.5">1, 2 &amp; 4-layer FR-4 with Lead-Free HASL or ENIG finish up to 400mm × 500mm.</p>
            </Card>
            <Card className="p-6 bg-white border border-slate-200 rounded-2xl">
              <Truck className="w-6 h-6 text-accent mb-3" />
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">Regional Dispatch</div>
              <div className="text-lg font-black text-[#002B66]">Coimbatore to All Tamil Nadu</div>
              <p className="text-xs text-text-secondary mt-1.5">Local pickup in Kurumbapalayam or ESD-shielded express shipping across TN &amp; India.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Capabilities Matrix */}
      <section className="py-20 bg-white">
        <div className="container px-6 max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <SectionHeader
              tag="Verified Manufacturing Specs"
              title="Technical"
              highlight="PCB Capabilities"
              subtitle="Exact electrical, dimensional, and assembly capabilities handled by our Coimbatore electronics team."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {capabilities.map((cap) => (
              <Card key={cap.label} className="p-6 border border-slate-200 rounded-2xl bg-white">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-sm font-black text-[#002B66] font-heading mb-1">{cap.label}</h2>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{cap.value}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workflows.map((wf) => (
              <Card key={wf.title} className="p-7 border border-slate-200 rounded-2xl bg-subtle/40">
                <Cpu className="w-6 h-6 text-accent mb-4" />
                <h3 className="text-lg font-black text-[#002B66] font-heading mb-2">{wf.title}</h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{wf.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Engineering Guides */}
      <section className="py-20 bg-subtle border-t border-border/50">
        <div className="container px-6 max-w-4xl mx-auto">
          <SectionHeader
            tag="FAQ & Guides"
            title="Common Questions"
            highlight="About TN PCB Orders"
            subtitle="Straight answers about files, turnaround, shipping, and combined mechanical fabrication."
          />

          <div className="space-y-4 mt-10 mb-12">
            {faqs.map((faq) => (
              <Card key={faq.q} className="p-6 bg-white border border-slate-200 rounded-2xl">
                <h3 className="text-sm sm:text-base font-bold text-[#002B66] mb-2">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{faq.a}</p>
              </Card>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-wrap gap-3 items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Related Resources:</span>
            <div className="flex flex-wrap gap-3">
              <Link href="/services/pcb-design-fabrication-assembly" className="text-xs font-bold text-accent hover:underline">
                Turnkey PCB Service Specs →
              </Link>
              <Link href="/blog/pcb-engineering/pcb-design-requirements-checklist" className="text-xs font-bold text-accent hover:underline">
                PCB Pre-Flight Checklist →
              </Link>
              <Link href="/blog/pcb-engineering/pcb-board-dimensions-area-guide" className="text-xs font-bold text-accent hover:underline">
                PCB Size &amp; Area Guide →
              </Link>
              <Link href="/embedded-systems-coimbatore" className="text-xs font-bold text-accent hover:underline">
                Embedded Systems Coimbatore →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dark CTA */}
      <section className="py-20 bg-gradient-to-br from-[#002B66] via-[#0A1F44] to-[#0F1115] text-white text-center">
        <div className="container px-6 max-w-3xl mx-auto">
          <h2 style={{ color: "#FFFFFF" }} className="text-3xl sm:text-4xl font-black font-heading mb-4">
            Send Your Gerber, BOM &amp; Centroid Files
          </h2>
          <p style={{ color: "#E2E8F0" }} className="text-base leading-relaxed mb-8">
            Upload files directly through our quote form (up to 25 MB) for DFM verification and direct manufacturing turnaround from Coimbatore.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button variant="primary" size="lg" className="!bg-[#FF6A00] hover:!bg-[#E05300] text-white font-bold px-8 py-4 rounded-full">
                Request PCB Assembly Quote <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <a
              href="https://wa.me/918148045030?text=Hi%20TAMIZH%20TECH%20PRIVATE%20LIMITED%2C%20I%20need%20a%20PCB%20fabrication%20and%20assembly%20quote%20for%20Tamil%20Nadu%20delivery."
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
