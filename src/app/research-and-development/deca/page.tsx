import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, CheckCircle2 } from "lucide-react";
import { DECA_PRODUCT, DECA_FEATURES, DECA_FAQS } from "@/data/deca";
import { BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";
import { DecaPilotForm } from "@/components/deca/DecaPilotForm";
import { DecaProductViewTracker } from "@/components/deca/DecaProductViewTracker";

export const metadata: Metadata = {
  title: DECA_PRODUCT.seoTitle,
  description: DECA_PRODUCT.seoDescription,
  alternates: {
    canonical: `https://www.tamizhtech.in${DECA_PRODUCT.canonicalPath}`,
  },
  openGraph: {
    title: DECA_PRODUCT.seoTitle,
    description: DECA_PRODUCT.seoDescription,
    url: `https://www.tamizhtech.in${DECA_PRODUCT.canonicalPath}`,
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: DECA_PRODUCT.seoTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: DECA_PRODUCT.seoTitle,
    description: DECA_PRODUCT.seoDescription,
    images: ["/logo/banner.png"],
  },
};

export default function DecaProductPage() {
  const siteUrl = "https://www.tamizhtech.in";
  const pageUrl = `${siteUrl}${DECA_PRODUCT.canonicalPath}`;

  const breadcrumbItems = [
    { name: "Home", url: siteUrl },
    { name: "Research & Development", url: `${siteUrl}/research-and-development` },
    { name: "DECA", url: pageUrl },
  ];

  // Descriptive entity schema for soft-launch product (no Offer, price, availability, or ratings)
  const decaEntitySchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    name: DECA_PRODUCT.seoTitle,
    description: DECA_PRODUCT.seoDescription,
    url: pageUrl,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: {
      "@type": "Thing",
      "@id": `${pageUrl}#deca`,
      name: `${DECA_PRODUCT.codeName} – ${DECA_PRODUCT.fullName}`,
      alternateName: ["DECA Robot", "DECA Smart Poultry Management Robot"],
      description:
        "An agricultural robotics system by TAMIZH TECH PRIVATE LIMITED, designed to assist broiler poultry farm operators with litter management, environmental monitoring, and intelligent farm alerts. Soft launch expected Mid-2027.",
      url: pageUrl,
    },
    publisher: { "@id": `${siteUrl}/#organization` },
  };

  return (
    <div className="bg-white min-h-screen text-text-primary">
      <DecaProductViewTracker />
      <BreadcrumbSchema items={breadcrumbItems} />
      <FAQSchema faqs={DECA_FAQS} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(decaEntitySchema) }}
      />

      {/* Soft Launch Hero */}
      <section className="pt-28 pb-16 lg:pt-32 lg:pb-20 bg-[#0A1F44] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />
        <div className="container max-w-6xl mx-auto px-6 relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="text-xs mb-6 flex flex-wrap items-center gap-2"
            style={{ color: "#CBD5E1" }}
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/research-and-development" className="hover:text-white transition-colors">
              Research &amp; Development
            </Link>
            <span>/</span>
            <span className="font-semibold" style={{ color: "#FFFFFF" }}>DECA</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#FF6B00]">
                  {DECA_PRODUCT.eyebrow}
                </span>
                <span
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-semibold"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#FF6B00]" />
                  {DECA_PRODUCT.statusBadge}
                </span>
              </div>

              <h1
                style={{ color: "#FFFFFF" }}
                className="!text-white text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight"
              >
                {DECA_PRODUCT.codeName} – {DECA_PRODUCT.fullName}
              </h1>

              <p
                style={{ color: "#E2E8F0" }}
                className="text-base sm:text-lg leading-relaxed max-w-2xl"
              >
                {DECA_PRODUCT.homepageDescription} Built in Coimbatore, Tamil Nadu for commercial broiler farms across regions including Palladam, Tiruppur, Namakkal, Erode, and Coimbatore.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href="#pilot-program"
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#E05E00] text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Apply for Pilot Program</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#features"
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Explore Features</span>
                </a>
              </div>
            </div>

            {DECA_PRODUCT.conceptVisualPath && (
              <div className="lg:col-span-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 bg-slate-900">
                  <Image
                    src={DECA_PRODUCT.conceptVisualPath}
                    alt={DECA_PRODUCT.conceptVisualAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Key Features Only */}
      <section id="features" className="scroll-mt-24 py-20 bg-slate-50 border-b border-slate-200">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF6B00] block mb-2">
              KEY FEATURES
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#002B66] font-heading tracking-tight mb-3">
              Designed for Modern Broiler Poultry Farms
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Core features introduced in DECA&apos;s soft launch ahead of our Mid-2027 release.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DECA_FEATURES.map((feature) => (
              <article
                key={feature.id}
                className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <CheckCircle2 className="w-5 h-5 text-[#FF6B00] mb-4" />
                  <h3 className="text-lg font-black text-[#002B66] font-heading mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feature.summary}
                  </p>
                  {feature.details && (
                    <ul className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-700 font-medium">
                      {feature.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#002B66]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pilot Program & Partnership Enquiries */}
      <section id="pilot-program" className="scroll-mt-24 py-20 bg-white border-b border-slate-200">
        <div className="container max-w-4xl mx-auto px-6">
          <div className="mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF6B00] block mb-2">
              PILOT &amp; PARTNERSHIP ENQUIRIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#002B66] font-heading tracking-tight mb-3">
              Register Interest for the DECA Pilot Program
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Soft launch is open ahead of our Mid-2027 release. Poultry farm operators, researchers, and technology partners can register interest below.
            </p>
          </div>

          <DecaPilotForm />
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="py-20 bg-slate-50">
        <div className="container max-w-4xl mx-auto px-6">
          <div className="mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF6B00] block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl font-black text-[#002B66] font-heading tracking-tight">
              DECA Soft Launch FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {DECA_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200 bg-white p-6 open:border-[#FF6B00]/50"
              >
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-bold text-[#002B66] text-sm sm:text-base font-heading">
                  <span>{faq.q}</span>
                  <span className="text-[#FF6B00] font-mono text-lg leading-none shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
