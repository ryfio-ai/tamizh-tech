"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Award, 
  ExternalLink, 
  FileText, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle, 
  Cpu, 
  Layers, 
  Wrench, 
  GraduationCap,
  Sparkles
} from "lucide-react";
import { robokitsList } from "@/data/robokitsData";
import { QuoteModal } from "@/components/forms/QuoteModal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";

export default function RoboKitsHubClient() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  return (
    <div className="bg-white text-text-primary text-left">
      {/* ── Breadcrumb Bar ── */}
      <section className="bg-subtle border-b border-border py-4">
        <div className="container px-6">
          <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs text-text-muted font-bold uppercase tracking-wider">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <span className="text-text-subtle">/</span>
            <span className="text-accent">RoboKits</span>
          </nav>
        </div>
      </section>

      {/* ── Hero ── */}
      <section className="py-16 md:py-24 border-b border-border bg-gradient-to-b from-subtle/50 to-white">
        <div className="container px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-wide uppercase mb-6">
            <Award className="w-3.5 h-3.5" />
            <span>Collegiate Tournament Hardware</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-text-primary uppercase tracking-tight leading-[1.1] mb-6">
            Competition RoboKits & Engineering Hardware
          </h1>

          <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-3xl mx-auto font-normal mb-8">
            Tournament-tested robotics kits, high-speed micro-metal drivetrains, precision laser-cut chassis, and radio control systems engineered for college tech fests, engineering symposiums, and national autonomous robotics challenges.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setIsQuoteOpen(true)}
              className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Request College / Bulk Quotation
            </Button>

            <a
              href="https://www.ttrc.store/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-accent/30 text-accent font-bold hover:bg-accent/5 hover:border-accent transition-all text-sm"
            >
              Shop Retail on TTRC Store
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <p className="mt-4 text-xs text-text-muted">
            * Tamizh Tech supports institutional bulk requirements and technical symposium track setups. Direct retail online purchasing is serviced by our official consumer e-commerce storefront at <a href="https://www.ttrc.store/" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-accent">TTRC Store</a>.
          </p>
        </div>
      </section>

      {/* ── RoboKits Grid ── */}
      <section className="py-20 bg-white border-b border-border">
        <div className="container px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
              Tournament Categories
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-text-primary uppercase tracking-tight">
              Standardized Competition Platforms
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Select a specialized category below for detailed technical architecture, tournament rulebook compliance, and pit strategy checklists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {robokitsList.map((kit) => (
              <Card
                key={kit.slug}
                className="p-0 overflow-hidden bg-white border border-border rounded-2xl flex flex-col hover:border-accent/40 hover:shadow-xl transition-all duration-300 group"
              >
                {/* Media banner */}
                <div className="relative aspect-[4/3] w-full bg-subtle overflow-hidden">
                  <Image
                    src={kit.image}
                    alt={kit.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded bg-black/75 text-white backdrop-blur-sm border border-white/20">
                      {kit.badge}
                    </span>
                  </div>
                </div>

                {/* Card content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
                      {kit.category}
                    </span>
                    <h3 className="text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                      {kit.title}
                    </h3>
                    <p className="mt-2 text-xs md:text-sm text-text-secondary leading-relaxed line-clamp-3">
                      {kit.summary}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1.5 pt-2 border-t border-border">
                    <div className="text-[11px] font-semibold text-text-secondary flex items-center justify-between">
                      <span className="text-text-muted">Target Arena:</span>
                      <span className="font-bold text-text-primary">{kit.architecture.dimensionBounds}</span>
                    </div>
                    <div className="text-[11px] font-semibold text-text-secondary flex items-center justify-between">
                      <span className="text-text-muted">Weight Class:</span>
                      <span className="font-bold text-text-primary">{kit.architecture.weightClass}</span>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="pt-2 flex items-center justify-between gap-3">
                    <Link
                      href={`/robokits/${kit.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
                    >
                      Engineering Specs
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={kit.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-text-muted hover:text-accent"
                    >
                      Retail Store
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── College Event Support & Institutional Sourcing ── */}
      <section className="py-20 bg-subtle/40 border-b border-border">
        <div className="container px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-accent mb-2 block">
                College Events & Tech Fests
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-text-primary uppercase tracking-tight">
                Complete Support for College Symposiums
              </h2>
              <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                Organizing a robotics event, line follower league, or RC obstacle race at your college? Tamizh Tech collaborates with student coordinators and faculty advisors to deliver dependable hardware infrastructure.
              </p>

              <div className="space-y-3">
                {[
                  "Standardized competition track layouts and timing gate specifications",
                  "Bulk student workshop kits with step-by-step assembly guides",
                  "Tournament rulebook templates vetted by experienced competition judges",
                  "Direct engineering support in Coimbatore, Chennai, and Tamil Nadu campuses",
                  "GST-compliant formal quotations and institutional PO processing"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs md:text-sm text-text-secondary">
                    <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => setIsQuoteOpen(true)}
                  className="bg-accent hover:bg-accent/90 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider cursor-pointer"
                >
                  Enquire for College Event
                </Button>
                <Link
                  href="/college-events"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border text-xs font-bold text-text-primary hover:border-accent hover:text-accent transition-colors"
                >
                  View College Events Page
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-8 rounded-2xl bg-white border border-border shadow-lg space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center font-bold">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary text-lg">Symposium Kit Packages</h3>
                    <p className="text-xs text-text-muted">Customized for 30 to 100+ Student Batches</p>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                  We supply pre-packaged component kits for line followers, robo race vehicles, and IoT prototypes tailored for 1-day to 3-day college hands-on workshops. Includes all essential hardware—chassis, motors, drivers, and breadboards.
                </p>

                <div className="p-4 rounded-xl bg-subtle border border-border text-xs text-text-secondary space-y-2">
                  <div className="font-bold text-text-primary flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    Regional Presence in Tamil Nadu
                  </div>
                  <p>
                    Coimbatore engineering headquarters with fast logistics across Chennai, Salem, Madurai, Tiruchirappalli, Erode, Tiruppur, and Bangalore.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Production ERP Quote Modal ── */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        defaultService="products"
        defaultRequirement="Inquiry regarding RoboKits bulk supply for college competition or engineering workshop."
      />
    </div>
  );
}
