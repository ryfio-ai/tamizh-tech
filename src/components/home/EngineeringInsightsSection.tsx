"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts, getBlogCategorySlug } from "@/data/blogPosts";
import { getBlogUrl } from "@/lib/routing";

export function EngineeringInsightsSection() {
  // Select 3 distinct technical guides covering PCB engineering, robotics & automation
  const selectedSlugs = [
    "pcb-fabrication-vs-assembly-pcba",
    "how-to-build-a-combat-robot",
    "plc-vs-scada-difference",
  ];

  const featured = selectedSlugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const articles = featured.length === 3 ? featured : blogPosts.slice(0, 3);

  return (
    <section className="py-20 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#C2410C] block mb-2">
              ENGINEERING INSIGHTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#002B66] font-heading tracking-tight">
              Technical Knowledge Centre
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mt-3">
              Practical engineering guides written for hardware teams covering PCB manufacturing, embedded systems, robotics, and industrial automation.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#C2410C] hover:text-[#9A3412] whitespace-nowrap"
          >
            <span>Browse All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => {
            const catSlug = article.categorySlug || getBlogCategorySlug(article.category);
            return (
              <article
                key={article.slug}
                className="rounded-2xl bg-white border border-slate-200 p-7 flex flex-col justify-between gap-5 hover:border-[#FF6A00]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 mb-3">
                    <span className="font-bold uppercase tracking-wider text-[#C2410C]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#002B66] font-heading leading-snug mb-2">
                    <Link href={getBlogUrl(catSlug, article.slug)} className="hover:text-[#FF6A00] transition-colors">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">{article.author}</span>
                  <Link
                    href={getBlogUrl(catSlug, article.slug)}
                    className="inline-flex items-center gap-1 font-bold text-[#002B66] hover:text-[#FF6A00]"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
