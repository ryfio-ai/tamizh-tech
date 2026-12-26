"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, FlaskConical, ShoppingBag } from "lucide-react";
import { DECA_PRODUCT } from "@/data/deca";
import { trackMarketingEvent } from "@/lib/analytics";

export function ProductsSection() {
  const storeUrl =
    "https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=home_product_portfolio";

  return (
    <section
      id="products"
      className="py-20 lg:py-24 bg-white border-b border-slate-200 scroll-mt-20"
    >
      <div className="container max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#FF6B00] block mb-2">
            PRODUCT PORTFOLIO
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#002B66] font-heading tracking-tight mb-3">
            Two Focused Brands. One Engineering Company.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Tamizh Tech leads corporate robotics product R&amp;D and B2B engineering manufacturing, while TTRC Store handles online sales of competition robots, spares, and educational kits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Tamizh Tech R&D / Product Development */}
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#002B66] text-white flex items-center justify-center">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/25">
                  Under R&amp;D
                </span>
              </div>

              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Tamizh Tech — Corporate &amp; R&amp;D
                </div>
                <h3 className="text-2xl font-black text-[#002B66] font-heading">
                  {DECA_PRODUCT.codeName} – {DECA_PRODUCT.fullName}
                </h3>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Agricultural robotics system designed to assist commercial broiler poultry farms with litter management, environmental monitoring, and intelligent farm alerts. Pilot interest is open.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200">
              <Link
                href={DECA_PRODUCT.canonicalPath}
                onClick={() =>
                  trackMarketingEvent("deca_product_view", { location: "product_portfolio" })
                }
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6B00] hover:text-[#FF6B00]"
              >
                <span>Explore DECA</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`${DECA_PRODUCT.canonicalPath}#pilot-program`}
                onClick={() =>
                  trackMarketingEvent("deca_pilot_click", { location: "product_portfolio" })
                }
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#002B66] hover:text-[#FF6B00]"
              >
                <span>Register Pilot Interest</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>

          {/* Card 2: TTRC Store — E-Commerce Brand */}
          <article className="rounded-2xl border border-slate-200 bg-white p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/25 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-[#002B66] border border-slate-200">
                  ttrc.store
                </span>
              </div>

              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">
                  TTRC — Product E-Commerce
                </div>
                <h3 className="text-2xl font-black text-[#002B66] font-heading">
                  Competition Robots, Components &amp; STEM Kits
                </h3>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Ready-to-ship competition robots, robotics components, spares, electronics products, and educational STEM kits are sold directly through our dedicated online store, TTRC Store.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <a
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackMarketingEvent("store_click", { location: "home_product_portfolio" })
                }
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#002B66] hover:bg-[#FF6B00] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Visit TTRC Store</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
