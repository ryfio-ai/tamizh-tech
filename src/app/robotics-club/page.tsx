import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Trophy, Wrench, Users, ShieldCheck, Bot, Cpu, Compass } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Tamizh Robotics Club | Community & Makers Hub Coimbatore",
  description:
    "Join Tamizh Robotics Club (TRC) — an active community of robot builders, hardware engineers, and makers in Coimbatore backed by TAMIZH TECH PRIVATE LIMITED.",
  alternates: {
    canonical: "https://www.tamizhtech.in/robotics-club",
  },
  openGraph: {
    title: "Tamizh Robotics Club | Community & Makers Hub Coimbatore",
    description:
      "Community for hardware builders, robotics competitors, and engineers in Coimbatore.",
    url: "https://www.tamizhtech.in/robotics-club",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
  },
};

const focusAreas = [
  {
    icon: Compass,
    title: "Autonomous Navigation & Control",
    desc: "High-speed path tracking, PID control loops, sensor calibration, and real-time arena strategy.",
  },
  {
    icon: ShieldCheck,
    title: "Combat & Mechanical Fabrication",
    desc: "SS 304 & SS 316 fiber laser-cut chassis engineering, impact-resistant drivetrains, and actuator mounts.",
  },
  {
    icon: Cpu,
    title: "Custom Electronics & Firmware",
    desc: "Custom motor drivers, wireless telemetry, power distribution boards, and embedded C/C++ bring-up.",
  },
  {
    icon: Trophy,
    title: "180+ Competitive Podium Wins",
    desc: "Track-tested robotics hardware built and refined with insights from engineering arenas across India.",
  },
];

const communityBenefits = [
  {
    icon: Trophy,
    title: "Arena Testing & Track Access",
    desc: "Benchmark prototypes on realistic competition tracks, obstacles, and test fixtures in Coimbatore.",
  },
  {
    icon: Wrench,
    title: "Tooling & Prototyping Peer Review",
    desc: "Collaborate with hardware engineers across PCB layout, 3D printing, and sheet metal tolerances.",
  },
  {
    icon: Users,
    title: "Builder & Competitor Network",
    desc: "Connect directly with active roboticists, makers, and hardware founders across Tamil Nadu.",
  },
];

export default function RoboticsClubPage() {
  const breadcrumbItems = [
    { name: "Home", url: "https://www.tamizhtech.in" },
    { name: "Robotics Club", url: "https://www.tamizhtech.in/robotics-club" },
  ];

  return (
    <div className="bg-white min-h-screen text-text-primary">
      <BreadcrumbSchema items={breadcrumbItems} />

      <PageHero
        title="Tamizh Robotics Club (TRC)"
        subtitle="A community of hardware builders, competitive roboticists, and engineering makers in Coimbatore backed by TAMIZH TECH PRIVATE LIMITED."
        breadcrumbActive="Robotics Club"
      />

      {/* Club Overview */}
      <section className="py-20 bg-white">
        <div className="container px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <AnimatedSection className="lg:col-span-5" direction="left">
              <div className="bg-subtle border border-border rounded-3xl p-8 flex flex-col items-center text-center shadow-xs">
                <div className="relative w-40 h-40 mb-5">
                  <Image
                    src="/logo/TTRC LOGO.png"
                    alt="Tamizh Robotics Club Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-accent mb-1">
                  EST. 2021 • COIMBATORE
                </span>
                <h2 className="text-2xl font-black text-[#002B66] font-heading uppercase">
                  Tamizh Robotics Club
                </h2>
                <p className="text-xs text-text-secondary mt-2">
                  Hardware Community Wing of TAMIZH TECH PRIVATE LIMITED
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection className="lg:col-span-7" direction="right" delay={0.1}>
              <span className="text-xs font-mono font-black uppercase tracking-widest text-accent block mb-2">
                COMMUNITY &amp; ROBOT BUILDERS
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#002B66] font-heading mb-4">
                Built by Makers Who Ship Real Hardware
              </h2>
              <p className="text-base text-text-secondary leading-relaxed mb-6">
                Established in 2021 as our founding tinkering collective in Coimbatore, Tamizh Robotics Club (TRC) brings together robotics competitors, hardware prototypers, and builders to test mechanisms on real tracks, refine designs, and collaborate on competitive hardware projects.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/robotics-club/join">
                  <Button
                    variant="primary"
                    size="lg"
                    className="!bg-[#FF6A00] hover:!bg-[#E05300] text-white font-bold px-7 py-3.5 rounded-full"
                  >
                    Join Tamizh Robotics Club <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </Link>
                <a
                  href="https://wa.me/918148045030?text=Hi%20TamizhTech%2C%20I%20would%20like%20to%20join%20the%20Tamizh%20Robotics%20Club."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-sm font-bold text-slate-800 transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </AnimatedSection>
          </div>

          {/* Technical Tracks */}
          <AnimatedSection className="mb-12">
            <SectionHeader
              tag="Focus Areas"
              title="Hardware &amp; Arena"
              highlight="Tracks"
              subtitle="Practical hardware tracks built around electronics, mechanical design, and field testing."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {focusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <AnimatedSection key={area.title} delay={idx * 0.06}>
                  <Card className="p-6 h-full border border-slate-200 hover:border-accent/40 rounded-2xl bg-subtle/40">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-black text-[#002B66] font-heading mb-2">
                      {area.title}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {area.desc}
                    </p>
                  </Card>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Community Benefits */}
          <div className="rounded-3xl bg-gradient-to-br from-[#002B66] via-[#0A1F44] to-[#0F1115] p-8 sm:p-12 text-white">
            <div className="max-w-2xl mb-10">
              <span className="text-[11px] font-mono uppercase tracking-widest text-accent block mb-2">
                WHY JOIN TRC
              </span>
              <h2 style={{ color: "#FFFFFF" }} className="text-2xl sm:text-3xl font-black font-heading">
                Collaborate with Coimbatore&rsquo;s Hardware Builders
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {communityBenefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="bg-white/5 border border-white/15 rounded-2xl p-6"
                  >
                    <Icon className="w-6 h-6 text-accent mb-3" />
                    <h3 style={{ color: "#FFFFFF" }} className="text-base font-bold font-heading mb-2">
                      {benefit.title}
                    </h3>
                    <p style={{ color: "#E2E8F0" }} className="text-xs leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
