import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Wrench, ShieldCheck, Layers, Bot, Zap } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Embedded Systems & IoT Development India | Coimbatore",
  description:
    "Custom embedded systems, ESP32, STM32 and RP2040 hardware design, firmware, sensor integration, IoT and Edge AI product development from Coimbatore, India.",
  alternates: {
    canonical: "https://www.tamizhtech.in/embedded-systems-coimbatore",
  },
  openGraph: {
    title: "Embedded Systems & IoT Development India | Coimbatore | Tamizh Tech",
    description:
      "Schematic design, 1-4 layer PCB layout, STM32/ESP32/RP2040 firmware, sensor integration, IoT and Edge AI hardware engineering from Coimbatore, India.",
    url: "https://www.tamizhtech.in/embedded-systems-coimbatore",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/pcb.jpg", width: 1200, height: 630, alt: "Embedded Systems and IoT Development India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Embedded Systems & IoT Development India | Coimbatore | Tamizh Tech",
    description:
      "ESP32, STM32, RP2040 embedded hardware, firmware, and IoT product development from Coimbatore, India.",
    images: ["/pcb.jpg"],
  },
};

const hardwareStacks = [
  {
    title: "Microcontroller & Edge Hardware",
    items: [
      "ESP32 Wi-Fi / BLE IoT gateway & controller boards",
      "STM32 & RP2040 real-time deterministic controllers",
      "Arduino-compatible carrier & sensor breakout PCBs",
    ],
  },
  {
    title: "Industrial Interfaces & Field Buses",
    items: [
      "RS485 & Modbus RTU / TCP telemetry modules",
      "CAN bus nodes & optoisolated digital/analog I/O",
      "LoRa long-range sensing & 2.4GHz RF receiver interfaces",
    ],
  },
  {
    title: "Power Electronics & Motion Drives",
    items: [
      "H-bridge DC motor drivers & 3S–4S LiPo 20A ESC boards",
      "MOSFET PWM switching & buck/boost DC-DC regulation rails",
      "Pneumatic solenoid timing controllers & Li-Po protection",
    ],
  },
];

const deliveredExamples = [
  {
    tag: "Delivered Platform",
    title: "High-Speed Competition Racing Robot Control & Chassis",
    desc: "Custom motor PWM driver firmware, low-loss power distribution harness, 2.4GHz RF telemetry, and CNC laser-cut sheet metal chassis assembled in Coimbatore.",
    href: "/projects/industrial-manufacturing/rc-robo-race-chassis-system",
  },
  {
    tag: "Delivered Platform",
    title: "Holonomic Soccer Robot & Solenoid Timing Controller",
    desc: "Microcontroller holonomic velocity mixer firmware driving 4 omnidirectional wheels paired with a high-flow 12V DC pneumatic solenoid controller rated to 8 bar.",
    href: "/projects/industrial-manufacturing/rc-robo-soccer-pneumatic-bot",
  },
  {
    tag: "In-House Electronics",
    title: "3S–4S LiPo 20A ESC & Custom Robotics Carrier PCBs",
    desc: "In-house designed, multi-layer copper motor speed controller boards and carrier PCBs engineered for continuous high-current robotics and bench testing.",
    href: "/services/pcb-design-fabrication-assembly",
  },
];

const faqs = [
  {
    q: "What embedded systems platforms does TAMIZH TECH PRIVATE LIMITED develop?",
    a: "We develop custom controller boards and firmware around ESP32, STM32, RP2040, and Arduino architectures, supporting RS485, CAN bus, Modbus, LoRa, Wi-Fi/BLE, PWM motor drives, and PLC/SCADA interfaces.",
  },
  {
    q: "Do you handle both hardware design and PCB assembly in Coimbatore?",
    a: "Yes. Our Kurumbapalayam facility manages schematic capture, 1–4 layer FR-4 layout, BOM sourcing, SMT/THT assembly, DC power-rail bring-up, initial firmware flashing, 3D printed housings, and SS 304/316 laser-cut brackets under one roof.",
  },
  {
    q: "How long does bare PCB and assembled embedded hardware take?",
    a: "Once schematic and layout Gerbers are finalized, bare FR-4 boards typically take 5 to 8 working days and turnkey assembled boards take 8 to 12 working days depending on component availability.",
  },
];

export default function EmbeddedSystemsCoimbatorePage() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Embedded Systems & IoT Hardware Development in Coimbatore",
      serviceType: "Embedded Hardware Engineering, Custom PCB Layout, Firmware & Prototyping",
      description:
        "Custom ESP32, STM32, IoT telemetry, motor driver PCBs, and embedded product engineering in Coimbatore, Tamil Nadu.",
      provider: {
        "@type": "LocalBusiness",
        name: "TAMIZH TECH PRIVATE LIMITED",
        image: "https://www.tamizhtech.in/logo/TTRC LOGO.png",
        telephone: "+91 81480 45030",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641107",
          addressCountry: "IN",
        },
        url: "https://www.tamizhtech.in/embedded-systems-coimbatore",
      },
      areaServed: [
        { "@type": "City", name: "Coimbatore" },
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "Country", name: "India" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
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
          name: "Embedded Systems Coimbatore",
          item: "https://www.tamizhtech.in/embedded-systems-coimbatore",
        },
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <PageHero
        title="Embedded Systems & IoT Hardware in Coimbatore"
        subtitle="TAMIZH TECH PRIVATE LIMITED designs custom microcontroller boards, power motor drivers, Industrial IoT telemetry nodes, and tested hardware assemblies under one roof in Kurumbapalayam, Coimbatore."
        breadcrumbActive="Embedded Systems Coimbatore"
      />

      {/* Core Embedded Stacks */}
      <section className="py-20 bg-white">
        <div className="container px-6 max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <SectionHeader
              tag="Embedded Engineering"
              title="Hardware & Firmware"
              highlight="Core Stacks"
              subtitle="Practical electronics architectures engineered for startups, factory machinery, and robotics systems."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {hardwareStacks.map((stack) => (
              <Card key={stack.title} className="p-7 border border-slate-200 rounded-2xl bg-white">
                <Cpu className="w-6 h-6 text-accent mb-4" />
                <h2 className="text-lg font-black text-[#002B66] font-heading mb-4">{stack.title}</h2>
                <ul className="space-y-2.5">
                  {stack.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          {/* Real Delivered & In-House Hardware */}
          <AnimatedSection className="mb-10">
            <SectionHeader
              tag="Verified Work"
              title="Built &amp; Tested"
              highlight="In Coimbatore"
              subtitle="Representative embedded and electro-mechanical assemblies built at our Kurumbapalayam lab."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deliveredExamples.map((ex) => (
              <Card key={ex.title} className="p-7 border border-slate-200 rounded-2xl bg-subtle/40 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold block mb-2">
                    {ex.tag}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-[#002B66] font-heading mb-2">{ex.title}</h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4">{ex.desc}</p>
                </div>
                <Link href={ex.href} className="text-xs font-bold text-accent hover:underline inline-flex items-center gap-1">
                  View technical breakdown <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Related Links */}
      <section className="py-20 bg-subtle border-t border-border/50">
        <div className="container px-6 max-w-4xl mx-auto">
          <SectionHeader
            tag="FAQ"
            title="Embedded Engineering"
            highlight="Questions"
            subtitle="Clear scope covering MCU selection, PCB fabrication, and one-roof mechanical integration."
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
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Related Pages:</span>
            <div className="flex flex-wrap gap-3">
              <Link href="/services/product-development" className="text-xs font-bold text-accent hover:underline">
                Product Development →
              </Link>
              <Link href="/pcb-assembly-tamil-nadu" className="text-xs font-bold text-accent hover:underline">
                PCB Assembly Tamil Nadu →
              </Link>
              <Link href="/blog/pcb-engineering/pcb-design-esp32-stm32-embedded-hardware" className="text-xs font-bold text-accent hover:underline">
                ESP32 &amp; STM32 Design Guide →
              </Link>
              <Link href="/industrial-automation-coimbatore" className="text-xs font-bold text-accent hover:underline">
                Industrial Automation Coimbatore →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#002B66] via-[#0A1F44] to-[#0F1115] text-white text-center">
        <div className="container px-6 max-w-3xl mx-auto">
          <h2 style={{ color: "#FFFFFF" }} className="text-3xl sm:text-4xl font-black font-heading mb-4">
            Start Your Embedded Hardware Build
          </h2>
          <p style={{ color: "#E2E8F0" }} className="text-base leading-relaxed mb-8">
            Share your block diagram, schematic, or enclosure constraints for an engineering review with our Coimbatore hardware team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button variant="primary" size="lg" className="!bg-[#FF6B00] hover:!bg-[#E05E00] text-white font-bold px-8 py-4 rounded-full">
                Discuss Embedded Project <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <a
              href="https://wa.me/918148045030?text=Hi%20TAMIZH%20TECH%20PRIVATE%20LIMITED%2C%20I%20would%20like%20to%20discuss%20an%20embedded%20systems%20and%20PCB%20project%20in%20Coimbatore."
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
