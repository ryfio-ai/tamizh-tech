import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, FlaskConical, Handshake, Newspaper } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { DECA_PRODUCT } from "@/data/deca";

export const metadata: Metadata = {
  title: "Research & Development | Robotics R&D India | Tamizh Tech",
  description:
    "Explore Tamizh Tech's robotics R&D in Coimbatore, including DECA — a smart poultry management robot under development — and industry research partnerships.",
  alternates: {
    canonical: "https://www.tamizhtech.in/research-and-development",
  },
  openGraph: {
    title: "Research & Development | Robotics R&D India | Tamizh Tech",
    description:
      "Agricultural robotics, autonomous navigation, embedded control systems, and applied hardware R&D in Coimbatore, Tamil Nadu.",
    url: "https://www.tamizhtech.in/research-and-development",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Tech Research and Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Research & Development | Robotics R&D India | Tamizh Tech",
    description:
      "Applied robotics R&D in Coimbatore including DECA agricultural robotics and industry partnerships.",
    images: ["/logo/banner.png"],
  },
};

const researchTracks = [
  {
    id: "robotics-research",
    icon: Compass,
    title: "Robotics Research",
    summary:
      "Applied engineering research across mobile robot kinematics, LiDAR and depth-camera navigation, rugged SS304 structural design, and embedded motor control.",
    highlights: [
      "Autonomous indoor navigation and obstacle-handling architectures",
      "Multi-sensor environmental instrumentation for harsh operating conditions",
      "Power distribution, battery management, and endurance optimization",
    ],
  },
  {
    id: "embedded-edge-ai",
    icon: Cpu,
    title: "Embedded Systems & Edge AI",
    summary:
      "Development of custom PCB controllers, deterministic microcontroller firmware, and camera-based edge inspection workflows designed for real-world deployments.",
    highlights: [
      "ESP32, STM32, and RP2040 control hardware prototyping",
      "Low-power telemetry and bilingual operator alert architectures",
      "Vision-assisted inspection research for industrial and agricultural tasks",
    ],
  },
  {
    id: "development-updates",
    icon: Newspaper,
    title: "Development Updates",
    summary:
      "Transparent milestone reporting on active hardware programs. Stages are marked complete only after engineering verification and formal testing.",
    highlights: [
      "DECA is currently in Engineering & Prototype Development",
      "Laboratory validation and safety evaluation plans in preparation",
      "Field-trial partnership interest open for poultry farm operators",
    ],
  },
];

export default function ResearchAndDevelopmentPage() {
  const breadcrumbItems = [
    { name: "Home", url: "https://www.tamizhtech.in" },
    {
      name: "Research & Development",
      url: "https://www.tamizhtech.in/research-and-development",
    },
  ];

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Research & Development | Tamizh Tech",
    description:
      "Tamizh Tech robotics research and development programs in Coimbatore, Tamil Nadu.",
    url: "https://www.tamizhtech.in/research-and-development",
    isPartOf: { "@id": "https://www.tamizhtech.in/#website" },
    about: { "@id": "https://www.tamizhtech.in/#organization" },
  };

  return (
    <div className="bg-white min-h-screen text-text-primary">
      <BreadcrumbSchema items={breadcrumbItems} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <PageHero
        title="Research & Development"
        subtitle="Practical robotics and hardware R&D engineered in Coimbatore — from autonomous agricultural systems to embedded controllers and field-ready prototyping."
        breadcrumbActive="Research & Development"
      />

      {/* Flagship Program: DECA */}
      <section className="py-16 lg:py-20 bg-[#0A1F44] text-white">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#FF6A00]">
                  FLAGSHIP R&amp;D PROGRAM
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold" style={{ color: "#FFFFFF" }}>
                  {DECA_PRODUCT.statusBadge}
                </span>
              </div>
              <h2 style={{ color: "#FFFFFF" }} className="!text-white text-3xl sm:text-4xl font-black tracking-tight">
                {DECA_PRODUCT.codeName} – {DECA_PRODUCT.fullName}
              </h2>
              <p style={{ color: "#CBD5E1" }} className="text-base leading-relaxed max-w-2xl">
                {DECA_PRODUCT.homepageDescription}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href={DECA_PRODUCT.canonicalPath}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FF6A00] hover:bg-[#E05300] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
              >
                <span>Explore DECA</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`${DECA_PRODUCT.canonicalPath}#pilot-program`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
              >
                <span>Apply for Pilot Program</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Research Tracks */}
      <section className="py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF6A00] block mb-2">
              APPLIED ENGINEERING FOCUS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#002B66] font-heading tracking-tight">
              Robotics Research &amp; Development Updates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {researchTracks.map((track) => {
              const Icon = track.icon;
              return (
                <article
                  key={track.id}
                  id={track.id}
                  className="scroll-mt-28 rounded-2xl border border-slate-200 bg-slate-50/50 p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#002B66] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-black text-[#002B66] font-heading mb-3">
                      {track.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {track.summary}
                    </p>
                    <ul className="space-y-2 text-xs text-slate-700 border-t border-slate-200 pt-4">
                      {track.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Research Partnerships */}
      <section id="partnerships" className="scroll-mt-24 py-20 bg-slate-50 border-t border-slate-200">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#FF6A00]">
                <Handshake className="w-4 h-4" />
                <span>RESEARCH PARTNERSHIPS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#002B66] font-heading">
                Collaborate with Tamizh Tech on Applied Hardware R&amp;D
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                We welcome technical collaboration enquiries from agricultural operators, industrial OEMs, sensor suppliers, and research institutions working on practical robotics and embedded hardware challenges.
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                <FlaskConical className="w-4 h-4 text-[#002B66]" />
                <span>In-house prototyping: PCB assembly, 3D printing &amp; SS304/316 laser cutting in Coimbatore</span>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href={`${DECA_PRODUCT.canonicalPath}#pilot-program`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#002B66] hover:bg-[#0A1F44] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
              >
                <span>DECA Partnership Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 hover:bg-slate-50 text-[#002B66] text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
              >
                <span>General Engineering Enquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
