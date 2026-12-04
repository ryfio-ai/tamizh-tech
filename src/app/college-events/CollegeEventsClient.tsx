"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  GraduationCap, 
  Trophy, 
  FileText, 
  ShieldCheck, 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  Wrench, 
  Layers, 
  ChevronDown, 
  MapPin,
  Calendar
} from "lucide-react";
import { QuoteModal } from "@/components/forms/QuoteModal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";

export default function CollegeEventsClient() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const services = [
    {
      title: "Robotics Hardware & Components",
      desc: "Standardized hardware components tailored for student participants and technical symposiums across India.",
      icon: Trophy,
      linkText: "Shop at TTRC.STORE →",
      linkHref: "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=college_events",
      isExternal: true
    },
    {
      title: "Symposium Track & Obstacle Setup",
      desc: "Technical guidance on building standard 30° ramps, rumble strips, bridge crossings, and high-contrast line tracking arenas adhering to national rules.",
      icon: Layers,
      linkText: "Competition Guides",
      linkHref: "/robotics-competitions"
    },
    {
      title: "College Workshops & Hands-on Bootcamps",
      desc: "1 to 3 day hands-on technical workshops covering embedded PID control, motor sizing, PCB layout, and sensor calibration led by experienced engineers.",
      icon: GraduationCap,
      linkText: "View Workshop Formats",
      linkHref: "/courses"
    },
    {
      title: "Rapid Prototyping for Student Projects",
      desc: "In-house 3D printing and SS 304/316 sheet metal laser cutting in Coimbatore for student teams needing custom chassis plates and sensor brackets before fest deadlines.",
      icon: Wrench,
      linkText: "Laser Cutting Services",
      linkHref: "/services/laser-cutting"
    }
  ];

  const faqs = [
    {
      q: "How can our college department order bulk kits for a tech fest workshop?",
      a: "You can submit an inquiry via our Request Quote form with your expected student count and event dates. We provide formal GST-compliant proforma invoices, curriculum outlines, and component breakdowns suitable for institutional approvals."
    },
    {
      q: "Does Tamizh Tech sponsor or co-host college technical symposiums?",
      a: "Yes. We regularly collaborate with engineering colleges across Coimbatore, Chennai, and Tamil Nadu as technical knowledge partners, providing workshop kits, judge participation, and merit awards."
    },
    {
      q: "What lead time is required for bulk college event kits?",
      a: "We recommend initiating requirements 2 to 3 weeks prior to your symposium date. This ensures sufficient time for component assembly, firmware verification, and safe courier delivery across India."
    },
    {
      q: "Can retail kits be purchased by individual student teams directly?",
      a: "Yes. Individual student competitors can purchase verified competition robot chassis, motors, and controllers with immediate dispatch from our official e-commerce store at TTRC Store (https://www.ttrc.store/)."
    }
  ];

  return (
    <div className="bg-white text-text-primary text-left">
      {/* ── Breadcrumb Bar ── */}
      <section className="bg-subtle border-b border-border py-4">
        <div className="container px-6">
          <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs text-text-muted font-bold uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <span className="text-text-subtle">/</span>
            <span className="text-accent">College Events & Symposiums</span>
          </nav>
        </div>
      </section>

      {/* ── Hero ── */}
      <section className="py-16 md:py-24 border-b border-border bg-gradient-to-b from-subtle/50 to-white">
        <div className="container px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-wide uppercase mb-6">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Collegiate Technical Support</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-text-primary uppercase tracking-tight leading-[1.1] mb-6">
            College Tech Fests & Robotics Symposiums
          </h1>

          <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-3xl mx-auto font-normal mb-8">
            Complete engineering support for university technical festivals, inter-college symposiums, and engineering department workshops across Coimbatore, Chennai, Tamil Nadu, and India.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setIsQuoteOpen(true)}
              className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Request College Event Quote
            </Button>

            <a
              href="https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=college_events"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-accent/30 text-accent font-bold hover:bg-accent/5 hover:border-accent transition-all text-sm"
            >
              Shop Hardware at TTRC.STORE
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Services for Colleges Grid ── */}
      <section className="py-20 bg-white border-b border-border">
        <div className="container px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
              What We Provide
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-text-primary uppercase tracking-tight">
              Event Hardware & Mentorship Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card
                  key={idx}
                  className="p-8 bg-subtle/30 border-border rounded-2xl flex flex-col justify-between hover:border-accent/40 hover:bg-subtle/60 transition-all"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center font-bold">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-text-primary">{item.title}</h3>
                    <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-border mt-4">
                    <Link
                      href={item.linkHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline uppercase tracking-wider"
                    >
                      {item.linkText}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Regional Reach & Transparency ── */}
      <section className="py-16 bg-subtle/30 border-b border-border">
        <div className="container px-6">
          <div className="p-8 rounded-2xl bg-white border border-border shadow-md max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-accent shrink-0" />
              <h3 className="text-xl font-bold text-text-primary uppercase tracking-tight">
                Authentic Regional Sourcing in Tamil Nadu & South India
              </h3>
            </div>
            <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
              Operating out of Kurumbapalayam, Coimbatore, Tamizh Tech actively supports engineering departments, student chapters (IEEE, ISTE, IETE), and robotics clubs across key educational corridors:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold text-text-primary">
              <div className="p-3 bg-subtle rounded-lg text-center border border-border">Coimbatore</div>
              <div className="p-3 bg-subtle rounded-lg text-center border border-border">Chennai</div>
              <div className="p-3 bg-subtle rounded-lg text-center border border-border">Madurai & Trichy</div>
              <div className="p-3 bg-subtle rounded-lg text-center border border-border">Salem & Erode</div>
            </div>
            <p className="text-xs text-text-muted italic">
              All bulk event kits are dispatched with verified billings and tracking. We maintain a genuine physical presence in Coimbatore, without claiming non-existent satellite branches.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="py-20 bg-white">
        <div className="container px-6 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
              Event Queries
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-text-primary uppercase tracking-tight">
              Frequently Asked Questions for Colleges
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-border bg-subtle/30 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-text-primary hover:text-accent transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-accent" : "text-text-muted"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-text-secondary leading-relaxed border-t border-border/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Button
              onClick={() => setIsQuoteOpen(true)}
              className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider cursor-pointer"
            >
              Discuss Your Symposium Requirements
            </Button>
          </div>
        </div>
      </section>

      {/* ── Production ERP Quote Modal ── */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        defaultService="training"
        defaultRequirement="Inquiry regarding college tech fest / engineering symposium robotics equipment or workshop."
      />
    </div>
  );
}
