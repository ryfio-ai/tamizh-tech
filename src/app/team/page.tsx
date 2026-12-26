import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Sparkles, ShieldCheck } from "lucide-react";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BreadcrumbSchema } from "@/components/JsonLd";
import TeamShowcase from "@/components/ui/team-showcase";

export const metadata: Metadata = {
  title: "Leadership & Engineering Team | TAMIZH TECH PRIVATE LIMITED",
  description:
    "Meet the Directors and engineering leadership behind TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) in Coimbatore — electronics, robotics & hardware manufacturing.",
  alternates: {
    canonical: "https://www.tamizhtech.in/team",
  },
  openGraph: {
    title: "Leadership & Engineering Team | TAMIZH TECH PRIVATE LIMITED",
    description:
      "Meet the Directors and engineering leadership behind TAMIZH TECH PRIVATE LIMITED in Coimbatore.",
    url: "https://www.tamizhtech.in/team",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leadership & Engineering Team | TAMIZH TECH PRIVATE LIMITED",
    description:
      "Meet the Directors and engineering leadership behind TAMIZH TECH PRIVATE LIMITED in Coimbatore.",
  },
};

const SHOW_FOUNDER_BIOS = false;
const SHOW_FOUNDER_CORE_DOMAINS = false;

const tamizharasanCoreDomains = [
  "Robotics",
  "Artificial Intelligence",
  "Autonomous Systems",
  "Embedded Systems",
  "Electronics & PCB Design",
  "Motor Drivers & Controllers",
  "Hardware Product Engineering",
  "Research & Development",
  "Technology Entrepreneurship",
];

const sathishCoreDomains = [
  "Robotics",
  "Artificial Intelligence",
  "Industrial Automation",
  "Manufacturing Technology",
  "Software Engineering",
  "Product Development",
  "Business Strategy",
];

export default function TeamPage() {
  const breadcrumbItems = [
    { name: "Home", url: "https://www.tamizhtech.in" },
    { name: "About", url: "https://www.tamizhtech.in/about" },
    { name: "Team", url: "https://www.tamizhtech.in/team" },
  ];

  return (
    <div className="bg-white min-h-screen text-text-primary text-left">
      <BreadcrumbSchema items={breadcrumbItems} />

      <PageHero
        title="Leadership & Engineering Team"
        subtitle="Meet the Board of Directors and core engineers driving electronics, robotics hardware design, and manufacturing at TAMIZH TECH PRIVATE LIMITED in Coimbatore."
        breadcrumbActive="Team"
      />

      {/* Board of Directors & Profiles Section */}
      <section className="section py-16 bg-white border-b border-border/50">
        <div className="container px-6 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-accent font-extrabold text-xs uppercase tracking-widest block mb-2 font-mono">
              BOARD OF DIRECTORS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-text-primary font-heading">
              Founders &amp; Promoters
            </h2>
            <p className="mt-3 text-sm text-text-muted">
              Corporate leadership steering product engineering, manufacturing, and strategic growth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Managing Director: Krishnan Tamizharasan Detailed Profile */}
            <div className="bg-subtle/60 border border-border rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-xs hover:border-accent/40 transition-colors">
              <div>
                <div className={`flex flex-col sm:flex-row sm:items-start gap-5 ${SHOW_FOUNDER_BIOS || SHOW_FOUNDER_CORE_DOMAINS ? "mb-6" : "mb-2"}`}>
                  <div className="relative w-24 h-28 rounded-2xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                    <Image
                      src="/team/Tamizharasan K.PNG"
                      alt="Krishnan Tamizharasan — Founder & Managing Director at TAMIZH TECH PRIVATE LIMITED"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/10 text-accent mb-2">
                      DIN: 12084525 • Promoter
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-text-primary font-heading leading-tight uppercase">
                      Krishnan Tamizharasan
                    </h3>
                    <p className="text-xs font-bold text-text-primary uppercase tracking-wider mt-1">
                      Robotics &amp; AI Entrepreneur | Hardware Engineering Leader
                    </p>
                    <p className="text-xs font-bold text-accent uppercase tracking-wider mt-0.5">
                      Founder &amp; Managing Director – Tamizh Tech Private Limited
                    </p>
                    <p className="text-xs italic text-text-secondary mt-2 border-l-2 border-accent pl-2.5">
                      Driving innovation in Robotics, Artificial Intelligence, Embedded Systems and Autonomous Technologies.
                    </p>
                  </div>
                </div>

                {/* Biography (hidden when SHOW_FOUNDER_BIOS is false) */}
                {SHOW_FOUNDER_BIOS && (
                  <div className="space-y-3 text-sm text-text-secondary leading-relaxed mb-6">
                    <p>
                      Krishnan Tamizharasan is a robotics and technology entrepreneur with an academic background in Electronics and Communication Engineering and advanced specialization in Robotics and Artificial Intelligence.
                    </p>
                    <p>
                      He holds a Bachelor of Engineering (B.E.) in Electronics and Communication Engineering from Adithya Institute of Technology, Coimbatore, and a Master of Technology (M.Tech.) in Robotics and Artificial Intelligence from Sri Ramakrishna Institute of Technology, Coimbatore.
                    </p>
                    <p>
                      As the Founder and Managing Director of Tamizh Tech Private Limited, he leads the company&apos;s vision, technical direction and product engineering initiatives, focusing on developing innovative robotics platforms, autonomous systems and intelligent hardware solutions.
                    </p>
                    <p>
                      His expertise and interests span robotics engineering, embedded systems, electronic hardware development, PCB design and assembly, motor drivers, control systems and autonomous robotic technologies.
                    </p>
                    <p>
                      He is focused on transforming engineering concepts into practical, reliable and scalable technology products through research, development and continuous innovation.
                    </p>
                  </div>
                )}

                {/* Core Domains (hidden when SHOW_FOUNDER_CORE_DOMAINS is false) */}
                {SHOW_FOUNDER_CORE_DOMAINS && (
                  <div className="mb-6">
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest text-text-muted block mb-2.5">
                      CORE DOMAINS
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {tamizharasanCoreDomains.map((domain) => (
                        <span
                          key={domain}
                          className="px-3 py-1 rounded-lg bg-white border border-border text-xs font-semibold text-text-primary"
                        >
                          {domain}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-5 border-t border-border/70 flex items-center justify-end">
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.linkedin.com/in/tamizharasan-k-1757a3301/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Krishnan Tamizharasan LinkedIn"
                    className="w-8 h-8 rounded-full bg-white border border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-colors"
                  >
                    <FaLinkedinIn className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.instagram.com/tamizharasan__k/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Krishnan Tamizharasan Instagram"
                    className="w-8 h-8 rounded-full bg-white border border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-colors"
                  >
                    <FaInstagram className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Director: Sathish Kumar P. Detailed Profile */}
            <div className="bg-subtle/60 border border-border rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-xs hover:border-accent/40 transition-colors">
              <div>
                <div className={`flex flex-col sm:flex-row sm:items-start gap-5 ${SHOW_FOUNDER_BIOS || SHOW_FOUNDER_CORE_DOMAINS ? "mb-6" : "mb-2"}`}>
                  <div className="relative w-24 h-28 rounded-2xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                    <Image
                      src="/team/sathish.jpeg"
                      alt="Sathish Kumar P. — Director at TAMIZH TECH PRIVATE LIMITED"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/10 text-accent mb-2">
                      DIN: 12084526 • Promoter
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-text-primary font-heading leading-tight">
                      Sathish Kumar P.
                    </h3>
                    <p className="text-xs font-bold text-text-primary uppercase tracking-wider mt-1">
                      Technology Entrepreneur &amp; Product Builder
                    </p>
                    <p className="text-xs font-bold text-accent uppercase tracking-wider mt-0.5">
                      Director &amp; Co-Founder – Tamizh Tech Private Limited
                    </p>
                    <p className="text-xs italic text-text-secondary mt-2 border-l-2 border-accent pl-2.5">
                      Building products at the intersection of Robotics, AI, Manufacturing and Software.
                    </p>
                  </div>
                </div>

                {/* Biography (hidden when SHOW_FOUNDER_BIOS is false) */}
                {SHOW_FOUNDER_BIOS && (
                  <div className="space-y-3 text-sm text-text-secondary leading-relaxed mb-6">
                    <p>
                      Sathish Kumar P. is a Production Engineering graduate from PSG College of Technology, entrepreneur, and product builder with a strong focus on the intersection of engineering, technology, and business. As Director &amp; Co-founder of <strong className="text-text-primary">TAMIZH TECH PRIVATE LIMITED</strong>, he builds technology-driven products and business initiatives across robotics, automation, software, and engineering.
                    </p>
                    <p>
                      As a <strong className="text-text-primary">first-generation founder</strong>—the first entrepreneur in his family—his journey began with a passion for robotics, coding, and hands-on engineering, evolving into product creation, company operations, and building from the ground up.
                    </p>
                    <p>
                      His experience spans AI, robotics, manufacturing, product development, and full-stack software development. At Tamizh Tech, he has contributed across technology, product development, and business operations—including initiatives such as <strong className="text-text-primary">TamizhTech.in</strong>, <strong className="text-text-primary">TTRC Store</strong>, <strong className="text-text-primary">Tamizh Tech ERP</strong>, and <strong className="text-text-primary">Thiranoli</strong>—alongside hands-on exposure to component selection, BOM preparation, supplier coordination, manufacturing feasibility, automation, and digital product engineering.
                    </p>
                    <p>
                      Driven by the intersection of <strong className="text-text-primary">AI × Manufacturing × Technology</strong>, he focuses on connecting engineering fundamentals with customer needs to create practical, high-value hardware and software products.
                    </p>
                    <p className="font-bold text-text-primary pt-1">
                      First-generation founder. Engineer by education. Product builder by passion. Always learning, always building.
                    </p>
                  </div>
                )}

                {/* Core Domains (hidden when SHOW_FOUNDER_CORE_DOMAINS is false) */}
                {SHOW_FOUNDER_CORE_DOMAINS && (
                  <div className="mb-6">
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest text-text-muted block mb-2.5">
                      CORE DOMAINS
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {sathishCoreDomains.map((domain) => (
                        <span
                          key={domain}
                          className="px-3 py-1 rounded-lg bg-white border border-border text-xs font-semibold text-text-primary"
                        >
                          {domain}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-5 border-t border-border/70 flex items-center justify-end">
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.linkedin.com/in/sathishkumarp126/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sathish Kumar P. LinkedIn"
                    className="w-8 h-8 rounded-full bg-white border border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-colors"
                  >
                    <FaLinkedinIn className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.instagram.com/sathishh_26/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sathish Kumar P. Instagram"
                    className="w-8 h-8 rounded-full bg-white border border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-colors"
                  >
                    <FaInstagram className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Team Showcase Section */}
      <section className="section py-16 bg-white">
        <div className="container px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-accent font-extrabold text-xs uppercase tracking-widest block mb-2 font-mono">
              THE MINDS BEHIND TAMIZHTECH
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-text-primary font-heading">
              Core Leadership &amp; Engineering
            </h2>
            <p className="mt-3 text-sm text-text-muted">
              Hover over any team member to view their profile, role, and professional links.
            </p>
          </div>

          <div className="bg-subtle/50 border border-border/60 rounded-3xl p-6 sm:p-10 shadow-xs">
            <TeamShowcase />
          </div>
        </div>
      </section>

      {/* Team Culture & Philosophy */}
      <section className="section py-16 bg-subtle border-t border-border">
        <div className="container px-6 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-6 bg-white rounded-2xl border border-border shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold uppercase tracking-tight text-text-primary mb-2">
                Hands-on Engineering
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                From fiber laser cutting and PCB assembly to embedded firmware, every engineer actively designs, tests, and builds hardware.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-border shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold uppercase tracking-tight text-text-primary mb-2">
                R&amp;D &amp; Product Development
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Continuous hardware innovation across autonomous drivetrains, embedded motor control, and industrial telemetry systems.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-border shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold uppercase tracking-tight text-text-primary mb-2">
                Quality-First Manufacturing
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Backed by 180+ podium wins with our robotic platforms and 15+ industry partners trusting our fabrication standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-20 text-text-primary border-t border-border/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255, 107, 0,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="container relative z-10 px-6 max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-black font-heading tracking-tight mb-4 text-text-primary uppercase">
              Want to Build the Future with Us?
            </h2>
            <p className="text-text-secondary mb-8 max-w-lg mx-auto leading-relaxed font-sans text-sm md:text-base">
              We are always looking for passionate robotics engineers, embedded developers, and manufacturing specialists to join our Coimbatore team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/careers" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full justify-center text-sm font-bold text-white !bg-[#FF6B00] hover:!bg-[#E05E00] px-8 py-3.5 rounded-lg border-none shadow-lg shadow-orange-500/25 transition-all">
                  View Open Roles <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link href="/contact" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full justify-center text-sm font-bold text-text-primary border-border hover:bg-subtle px-8 py-3 rounded-lg">
                  Contact Team
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
