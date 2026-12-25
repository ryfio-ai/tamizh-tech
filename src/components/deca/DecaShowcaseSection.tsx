"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Calendar } from "lucide-react";
import { DECA_PRODUCT, DECA_FEATURES } from "@/data/deca";
import { trackMarketingEvent, trackMarketingEventOnce } from "@/lib/analytics";

export function DecaShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          trackMarketingEventOnce("deca_section_view", "homepage_deca", {
            product: "DECA",
            status: "soft_launch_mid_2027",
          });
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="deca-soft-launch"
      className="py-20 lg:py-24 bg-[#0A1F44] text-white border-b border-white/10 relative overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Soft Launch Positioning */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#FF6A00]">
                {DECA_PRODUCT.eyebrow}
              </span>
              <span
                style={{ color: "#FFFFFF" }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-semibold"
              >
                <Calendar className="w-3.5 h-3.5 text-[#FF6A00]" />
                {DECA_PRODUCT.statusBadge}
              </span>
            </div>

            <div>
              <p
                style={{ color: "#FFFFFF" }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none mb-3"
              >
                {DECA_PRODUCT.codeName}
              </p>
              <h2
                style={{ color: "#FFFFFF" }}
                className="!text-white text-2xl sm:text-3xl font-bold tracking-tight leading-snug"
              >
                {DECA_PRODUCT.homepageHeadline}
              </h2>
            </div>

            <p
              style={{ color: "#E2E8F0" }}
              className="text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              {DECA_PRODUCT.homepageDescription}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href={`${DECA_PRODUCT.canonicalPath}#pilot-program`}
                onClick={() =>
                  trackMarketingEvent("deca_pilot_click", {
                    location: "homepage_deca_section",
                  })
                }
                style={{ color: "#FFFFFF" }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
              >
                <span>Apply for Pilot Program</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={DECA_PRODUCT.canonicalPath}
                onClick={() =>
                  trackMarketingEvent("deca_product_view", {
                    location: "homepage_deca_cta",
                  })
                }
                style={{ color: "#FFFFFF" }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
              >
                <span>Explore DECA</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Optional Product Visual or Clean Key Features Grid */}
          <div className="lg:col-span-6">
            {DECA_PRODUCT.conceptVisualPath ? (
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 bg-slate-900">
                <Image
                  src={DECA_PRODUCT.conceptVisualPath}
                  alt={DECA_PRODUCT.conceptVisualAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            ) : (
              <div className="rounded-2xl bg-white/[0.06] border border-white/20 p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-6">
                  <span
                    style={{ color: "#FFFFFF" }}
                    className="text-xs font-mono font-bold uppercase tracking-wider"
                  >
                    Key Features
                  </span>
                  <span
                    style={{ color: "#FF6A00" }}
                    className="text-[11px] font-mono font-bold uppercase tracking-wider"
                  >
                    Mid-2027
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {DECA_FEATURES.map((feature) => (
                    <div key={feature.id} className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#FF6A00] shrink-0" />
                        <span
                          style={{ color: "#FFFFFF" }}
                          className="text-sm font-bold"
                        >
                          {feature.title}
                        </span>
                      </div>
                      <p
                        style={{ color: "#CBD5E1" }}
                        className="text-xs leading-relaxed pl-6"
                      >
                        {feature.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
