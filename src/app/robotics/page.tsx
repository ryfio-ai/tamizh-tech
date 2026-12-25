import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bot, Cpu, Eye, Factory, Compass, Sparkles, CheckCircle2, ShoppingBag } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Robotics & Automation Engineering | TAMIZH TECH PRIVATE LIMITED",
  description:
    "Custom robotics engineering, industrial automation, autonomous platforms, computer vision systems, and precision chassis fabrication in Coimbatore, Tamil Nadu.",
  alternates: {
    canonical: "https://www.tamizhtech.in/robotics",
  },
  openGraph: {
    title: "Robotics & Automation Engineering | Tamizh Tech",
    description:
      "Custom robotics engineering, industrial automation, autonomous platforms, and hardware R&D in Coimbatore.",
    url: "https://www.tamizhtech.in/robotics",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/hero-robotics.jpg", width: 1200, height: 630, alt: "Tamizh Tech Robotics Engineering" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robotics & Automation Engineering | Tamizh Tech",
    description: "Custom robotics engineering, industrial automation, and hardware R&D in Coimbatore.",
    images: ["/hero-robotics.jpg"],
  },
};

const roboticsCapabilities = [
  {
    icon: Bot,
    title: "Custom Robotics Engineering",
    description:
      "End-to-end mechanical chassis design, stainless steel fabrication, high-torque drive systems, and custom embedded control electronics built under one roof.",
    href: "/services/robotics-automation",
    features: [
      "SS 304 & SS 316 fiber laser-cut robot frames",
      "FDM & SLA 3D-printed brackets, gears, and housings",
      "Custom PCB motor drivers & power distribution rails",
    ],
  },
  {
    icon: Factory,
    title: "Industrial & Factory Automation",
    description:
      "Automated material handling modules, custom PLC/SCADA integration, sensor instrumentation, and motorized actuator rigs for manufacturing lines.",
    href: "/services/industrial-automation",
    features: [
      "PLC & SCADA logic programming & control panels",
      "Conveyor actuation, limit sensing & pick-and-place setups",
      "24V industrial telemetry nodes (RS485 / CAN / Modbus)",
    ],
  },
  {
    icon: Eye,
    title: "Embedded AI & Machine Vision",
    description:
      "Camera-guided sorting, visual defect checks, and edge telemetry nodes powered by embedded Linux and microcontroller architectures.",
    href: "/services#ai",
    features: [
      "OpenCV vision pipelines & optical inspection fixtures",
      "Embedded controller bring-up (STM32, ESP32, RPi)",
      "Real-time telemetry & actuator feedback loops",
    ],
  },
  {
    icon: Compass,
    title: "Autonomous Systems & R&D",
    description:
      "Ongoing in-house research & development on autonomous mobile navigation, sensor fusion, multi-axis control loops, and next-generation hardware platforms.",
    href: "/contact",
    features: [
      "PID control tuning & high-speed reflectance tracking",
      "LiDAR / ultrasonic obstacle avoidance integration",
      "Wireless RF & telemetry command protocols",
    ],
  },
];

export default function RoboticsPage() {
  const breadcrumbItems = [
    { name: "Home", url: "https://www.tamizhtech.in" },
    { name: "Robotics", url: "https://www.tamizhtech.in/robotics" },
  ];

  const storeUrl =
    "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=robotics_page_store";

  return (
    <div className="bg-white min-h-screen text-text-primary">
      <BreadcrumbSchema items={breadcrumbItems} />

      <PageHero
        title="Robotics, Automation & Hardware R&D"
        subtitle="We design, prototype, and manufacture custom robotics hardware, industrial automation systems, and autonomous platforms in Coimbatore, Tamil Nadu."
        breadcrumbActive="Robotics"
      />

      {/* Core Robotics Capabilities */}
      <section className="py-20 bg-white">
        <div className="container px-6 max-w-6xl mx-auto">
          <AnimatedSection className="mb-14">
            <SectionHeader
              tag="Robotics Capabilities"
              title="Engineering Intelligent"
              highlight="Physical Hardware"
              subtitle="From laser-cut stainless steel chassis and high-current PCBs to closed-loop control firmware."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {roboticsCapabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <AnimatedSection key={cap.title} delay={idx * 0.08}>
                  <Card className="p-8 h-full flex flex-col justify-between border border-slate-200 hover:border-accent/40 transition-all rounded-2xl bg-subtle/40">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-5">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-[#002B66] font-heading mb-3">
                        {cap.title}
                      </h2>
                      <p className="text-sm text-text-secondary leading-relaxed mb-6">
                        {cap.description}
                      </p>
                      <ul className="space-y-2.5 pt-4 border-t border-slate-200/80 mb-6">
                        {cap.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={cap.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-accent-hover transition-colors"
                    >
                      <span>Explore details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </Card>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* In-Development Autonomous Robotics R&D Showcase */}
      <section className="py-20 bg-subtle border-t border-border/50">
        <div className="container px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <AnimatedSection className="lg:col-span-6" direction="left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[11px] font-mono uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>IN-HOUSE R&amp;D • ACTIVE LAB</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#002B66] font-heading tracking-tight mb-4">
                180+ Podium Wins Backed by In-House Hardware Engineering
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6">
                Our robotics team designs, laser-cuts, prints, and populates embedded motor control PCBs at our Kurumbapalayam facility in Coimbatore. We build both custom R&amp;D systems for industry clients and proven hardware platforms tested under high-stress tournament environments.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <div className="text-2xl font-black font-mono text-[#002B66]">180+</div>
                  <div className="text-xs font-bold text-slate-600 uppercase tracking-wide mt-0.5">
                    Podium Wins
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <div className="text-2xl font-black font-mono text-accent">100%</div>
                  <div className="text-xs font-bold text-slate-600 uppercase tracking-wide mt-0.5">
                    Coimbatore Built
                  </div>
                </div>
              </div>

              <Link href="/contact">
                <Button variant="primary" className="!bg-[#FF6A00] hover:!bg-[#E05300] text-white font-bold px-6 py-3 rounded-full">
                  Discuss a Custom Robotics Build <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
            </AnimatedSection>

            <AnimatedSection className="lg:col-span-6" direction="right" delay={0.1}>
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-900">
                <Image
                  src="/hero-robotics.jpg"
                  alt="Custom robotics engineering and hardware development at TAMIZH TECH PRIVATE LIMITED"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Official TTRC.STORE Band */}
      <section className="py-16 bg-white border-t border-border/40">
        <div className="container px-6 max-w-6xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-br from-[#002B66] via-[#0A1F44] to-[#0F1115] p-8 sm:p-12 text-white relative overflow-hidden shadow-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
            <div className="max-w-2xl text-center md:text-left relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-mono uppercase tracking-wider mb-4">
                <ShoppingBag className="w-3.5 h-3.5 text-accent" />
                <span>OFFICIAL HARDWARE STORE</span>
              </div>
              <h2 style={{ color: "#FFFFFF" }} className="text-3xl sm:text-4xl font-black font-heading tracking-tight mb-3">
                Want to buy our products?
              </h2>
              <p style={{ color: "#E2E8F0" }} className="text-base sm:text-lg leading-relaxed font-sans">
                All TamizhTech robotics and electronics products are available on our official store.
              </p>
            </div>
            <div className="shrink-0 relative z-10">
              <a
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-accent hover:bg-accent-hover text-white font-black text-sm tracking-wide shadow-xl shadow-accent/25 hover:shadow-accent/40 transition-all hover:scale-105"
              >
                <span>Shop at TTRC.STORE</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
