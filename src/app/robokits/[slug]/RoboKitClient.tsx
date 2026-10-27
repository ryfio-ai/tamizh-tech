"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Check, 
  ExternalLink, 
  FileText, 
  Cpu, 
  ShieldCheck, 
  Award, 
  ChevronDown, 
  Layers, 
  Wrench, 
  Compass, 
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { RoboKitDetail } from "@/data/robokitsData";
import { QuoteModal } from "@/components/forms/QuoteModal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";

interface RoboKitClientProps {
  kit: RoboKitDetail;
}

export default function RoboKitClient({ kit }: RoboKitClientProps) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-white text-text-primary text-left">
      {/* ── Breadcrumb & Navigation Bar ── */}
      <section className="bg-subtle border-b border-border py-4">
        <div className="container px-6">
          <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs text-text-muted font-bold uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-text-subtle" />
            <Link href="/robokits" className="hover:text-accent transition-colors">RoboKits</Link>
            <ChevronRight className="w-3.5 h-3.5 text-text-subtle" />
            <span className="text-accent">{kit.title}</span>
          </nav>
        </div>
      </section>

      {/* ── Hero / Overview Section ── */}
      <section className="py-12 md:py-20 border-b border-border bg-gradient-to-b from-subtle/40 to-white">
        <div className="container px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-wide uppercase">
                <Award className="w-3.5 h-3.5" />
                <span>{kit.badge}</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-text-primary uppercase tracking-tight leading-[1.15]">
                {kit.h1}
              </h1>

              <p className="text-base md:text-lg text-text-secondary leading-relaxed font-normal">
                {kit.summary}
              </p>

              {/* Local Trust Banner */}
              <div className="p-4 rounded-xl bg-subtle border border-border text-xs text-text-secondary flex flex-wrap items-center gap-4">
                <span className="font-semibold text-text-primary flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  Engineering Facility:
                </span>
                <span>Coimbatore, Tamil Nadu</span>
                <span className="text-text-subtle">•</span>
                <span>Regional Sourcing: Chennai, Coimbatore & TN Colleges</span>
                <span className="text-text-subtle">•</span>
                <span>India-Wide Delivery</span>
              </div>

              {/* Action Buttons with Strict Business Separation */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={() => setIsQuoteOpen(true)}
                  className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Request College / Bulk Quote
                </Button>

                <a
                  href={kit.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-accent/30 text-accent font-bold hover:bg-accent/5 hover:border-accent transition-all text-sm"
                >
                  Buy Retail on TTRC Store
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <p className="text-xs text-text-muted italic">
                * Tamizh Tech coordinates institutional bulk requirements, rulebook compliance, and symposium lab sourcing. Individual retail purchasing is fulfilled directly via the official <a href="https://www.ttrc.store/" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-accent">TTRC Store</a>.
              </p>
            </div>

            {/* Right Media / Image Card */}
            <div className="lg:col-span-5">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-border shadow-xl bg-subtle group">
                <Image
                  src={kit.image}
                  alt={kit.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent bg-black/60 px-2.5 py-1 rounded">
                      {kit.category}
                    </span>
                    <h3 className="text-lg font-bold mt-2">{kit.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Key Technical Specifications Table ── */}
      <section className="py-16 bg-white border-b border-border">
        <div className="container px-6">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
              Benchmarked Hardware
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-text-primary uppercase tracking-tight">
              Engineering Specifications
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Precision-matched components adhering to standard national collegiate tournament guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {kit.specs.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-border bg-subtle/50 hover:bg-subtle transition-colors"
              >
                <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
                  {item.label}
                </span>
                <span className="text-sm font-semibold text-text-primary block">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Multi-System Architecture ── */}
      <section className="py-16 bg-subtle/30 border-b border-border">
        <div className="container px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
              System Breakdown
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-text-primary uppercase tracking-tight">
              Modular Robot Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-6 bg-white border-border rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary text-base">Chassis & Frame</h3>
                  <span className="text-xs text-text-muted">Rigidity & Weight Distribution</span>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {kit.architecture.chassis}
              </p>
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs font-bold text-text-primary">
                <span>Bounds: {kit.architecture.dimensionBounds}</span>
                <span>Class: {kit.architecture.weightClass}</span>
              </div>
            </Card>

            <Card className="p-6 bg-white border-border rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary text-base">Drivetrain & Motors</h3>
                  <span className="text-xs text-text-muted">Traction & Dynamic Acceleration</span>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {kit.architecture.drivetrain}
              </p>
            </Card>

            <Card className="p-6 bg-white border-border rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary text-base">Power Architecture</h3>
                  <span className="text-xs text-text-muted">High-Discharge Protection</span>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {kit.architecture.power}
              </p>
            </Card>

            <Card className="p-6 bg-white border-border rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary text-base">Control & Firmware</h3>
                  <span className="text-xs text-text-muted">Signal Processing & Algorithms</span>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {kit.architecture.control}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* ── College Event & Tournament Readiness ── */}
      <section className="py-16 bg-white border-b border-border">
        <div className="container px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
                Collegiate Events
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-text-primary uppercase tracking-tight">
                Designed for Engineering Tech Fests
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed">
                Our platforms are tuned around actual college tournament environments across Coimbatore, Chennai, and Tamil Nadu institutions.
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">Target Event Categories:</h4>
                <div className="flex flex-wrap gap-2">
                  {kit.eventFocus.eventTypes.map((event, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-subtle border border-border text-xs font-bold text-text-secondary"
                    >
                      {event}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
                <h4 className="text-xs font-bold text-accent uppercase tracking-wider mb-1">
                  Key Track Challenges Addressed:
                </h4>
                <ul className="space-y-1.5 text-xs text-text-secondary">
                  {kit.eventFocus.keyChallenges.map((ch, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {kit.guideUrl && (
                <div className="pt-2">
                  <Link
                    href={kit.guideUrl}
                    className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline"
                  >
                    Read complete tournament rulebook & pit strategy guide
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>

            {/* Pit Preparation Checklist */}
            <div className="lg:col-span-6">
              <div className="p-6 md:p-8 rounded-2xl bg-subtle border border-border space-y-6">
                <h3 className="text-lg font-bold text-text-primary uppercase tracking-tight flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                  Pre-Tournament Pit Checklist
                </h3>
                <p className="text-xs text-text-secondary">
                  Perform these checks before presenting the robot at technical inspection:
                </p>

                <div className="space-y-3">
                  {kit.tournamentChecklist.map((check, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-text-secondary">
                      <div className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        {idx + 1}
                      </div>
                      <span className="leading-relaxed">{check}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-border">
                  <Button
                    onClick={() => setIsQuoteOpen(true)}
                    className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Discuss Institutional Event Requirements
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Engineering Fabrication Services ── */}
      <section className="py-16 bg-subtle/30 border-b border-border">
        <div className="container px-6">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
              In-House Capabilities
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-text-primary uppercase tracking-tight">
              Complementary Engineering Services
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Need custom modifications, spare chassis parts, or specialized electronics for this kit?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {kit.relatedServices.map((serv, idx) => (
              <Link
                key={idx}
                href={serv.href}
                className="group p-6 rounded-xl bg-white border border-border hover:border-accent/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-bold text-text-primary text-base group-hover:text-accent transition-colors flex items-center justify-between">
                    {serv.title}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                    {serv.desc}
                  </p>
                </div>
                <span className="mt-4 text-xs font-bold text-accent uppercase tracking-wider">
                  Learn More →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ Section with Structured Content ── */}
      <section className="py-16 bg-white">
        <div className="container px-6 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
              Got Questions?
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-text-primary uppercase tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {kit.faqs.map((faq, idx) => {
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

          {/* Bottom Enquiry CTA Banner */}
          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 text-center space-y-4">
            <h3 className="text-lg md:text-xl font-bold text-text-primary uppercase tracking-tight">
              Hosting a Robotics Symposium or College Workshop?
            </h3>
            <p className="text-xs md:text-sm text-text-secondary max-w-xl mx-auto">
              We provide tournament-ready track layouts, bulk competition kits, rulebook consultation, and faculty development support across Tamil Nadu.
            </p>
            <div className="pt-2">
              <Button
                onClick={() => setIsQuoteOpen(true)}
                className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-3 rounded-xl text-xs uppercase tracking-wider cursor-pointer"
              >
                Request College Event Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Production ERP Quote Modal ── */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        defaultService="products"
        defaultRequirement={`Inquiry regarding ${kit.title} for college competition or bulk institutional requirement.`}
        productContext={{
          sourceType: "product",
          productName: kit.title,
          productSlug: kit.slug,
          categorySlug: "competition-kits",
          sourcePage: `/robokits/${kit.slug}`
        }}
      />
    </div>
  );
}
