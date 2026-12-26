"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Mail, Phone, MapPin, ChevronUp, ChevronDown, ArrowRight, ExternalLink } from "lucide-react";
import { FaLinkedin, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { trackMarketingEvent } from "@/lib/analytics";

const QuoteModal = dynamic(
  () => import("@/components/forms/QuoteModal").then((m) => m.QuoteModal),
  { ssr: false }
);

const socialLinks = [
  { icon: FaLinkedin, href: "https://www.linkedin.com/company/tamizh-tech-robotics-company", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://www.instagram.com/tamizh_tech_robotics_company", label: "Instagram" },
  { icon: FaYoutube, href: "https://www.youtube.com/@covaiscientist", label: "YouTube" },
  { icon: FaWhatsapp, href: "https://wa.me/918148045030", label: "WhatsApp" },
];

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    rd: false,
    services: false,
    store: false,
    company: false,
  });

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openQuote = (serviceId?: string) => {
    trackMarketingEvent("quote_modal_open", { location: "footer" });
    setQuoteService(serviceId);
    setIsQuoteOpen(true);
  };

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-[#002B66] hover:bg-[#FF6B00] text-white flex items-center justify-center shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
          aria-label="Back to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      <footer className="bg-white border-t border-slate-200 text-[#002B66]">
        {/* Main 5-Column Corporate Navigation */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="hidden lg:grid grid-cols-5 gap-8 items-start">
            {/* Brand */}
            <div className="space-y-4 pr-2">
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="/logo/TTRC LOGO.png"
                  alt="TAMIZH TECH PRIVATE LIMITED"
                  width={42}
                  height={42}
                  className="object-contain"
                />
                <div className="flex flex-col leading-none">
                  <span className="text-lg font-extrabold tracking-tight text-[#002B66]">
                    TAMIZH <span className="text-[#FF6B00]">TECH</span>
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500 mt-0.5">
                    Private Limited
                  </span>
                </div>
              </Link>
              <p className="text-xs font-bold text-[#002B66]">Engineering What&apos;s Next.</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                An Indian robotics and hardware technology company developing its own products and delivering end-to-end engineering and manufacturing solutions from Coimbatore, Tamil Nadu.
              </p>
            </div>

            {/* Engineering & Manufacturing */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#002B66] border-b border-slate-100 pb-2">
                Engineering &amp; Mfg
              </h3>
              <ul className="space-y-2 text-xs text-slate-600">
                <li><Link href="/services/pcb-design-fabrication-assembly" className="hover:text-[#FF6B00]">PCB Fabrication &amp; Assembly</Link></li>
                <li><Link href="/services/3d-printing" className="hover:text-[#FF6B00]">3D Printing &amp; Prototyping</Link></li>
                <li><Link href="/services/laser-cutting" className="hover:text-[#FF6B00]">SS 304/316 Laser Cutting</Link></li>
                <li><Link href="/embedded-systems-coimbatore" className="hover:text-[#FF6B00]">Embedded Systems</Link></li>
                <li><Link href="/services/industrial-automation" className="hover:text-[#FF6B00]">Industrial Automation</Link></li>
                <li><Link href="/services/product-development" className="hover:text-[#FF6B00]">Product Development</Link></li>
                <li><Link href="/pcb-assembly-tamil-nadu" className="hover:text-[#FF6B00]">PCB Assembly Tamil Nadu</Link></li>
                <li className="pt-1">
                  <Link href="/services" className="text-xs font-bold text-[#FF6B00] hover:underline inline-flex items-center gap-1">
                    All Capabilities <ArrowRight className="w-3 h-3" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* R&D & Resources */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#002B66] border-b border-slate-100 pb-2">
                R&amp;D &amp; Resources
              </h3>
              <ul className="space-y-2 text-xs text-slate-600">
                <li>
                  <Link href="/research-and-development/deca" className="font-semibold text-[#FF6B00] hover:underline">
                    DECA Poultry Robot (R&amp;D)
                  </Link>
                </li>
                <li><Link href="/research-and-development" className="hover:text-[#FF6B00]">Research &amp; Development</Link></li>
                <li><Link href="/robotics" className="hover:text-[#FF6B00]">Robotics Engineering</Link></li>
                <li><Link href="/projects" className="hover:text-[#FF6B00]">Engineering Projects</Link></li>
                <li><Link href="/case-studies" className="hover:text-[#FF6B00]">Case Studies</Link></li>
                <li><Link href="/blog" className="hover:text-[#FF6B00]">Technical Knowledge Centre</Link></li>
                <li><Link href="/blog/pcb-engineering" className="hover:text-[#FF6B00]">PCB Engineering Guides</Link></li>
              </ul>
            </div>

            {/* TTRC Store */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#002B66]">
                  TTRC Store
                </h3>
                <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 bg-slate-100 text-[#002B66] rounded">
                  ttrc.store
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="text-xs font-bold text-[#002B66]">Product E-Commerce</div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Competition robots, electronics components, spares, and educational STEM kits are sold separately on our official store.
                </p>
                <a
                  href="https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=footer_store_card"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackMarketingEvent("store_click", { location: "footer" })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#002B66] hover:bg-[#FF6B00] text-white text-xs font-bold rounded-lg transition-colors"
                >
                  <span>Visit TTRC Store</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Company */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#002B66] border-b border-slate-100 pb-2">
                Company
              </h3>
              <ul className="space-y-2 text-xs text-slate-600">
                <li><Link href="/about" className="hover:text-[#FF6B00]">About Tamizh Tech</Link></li>
                <li><Link href="/team" className="hover:text-[#FF6B00]">Leadership &amp; Team</Link></li>
                <li><Link href="/industries" className="hover:text-[#FF6B00]">Industries Served</Link></li>
                <li><Link href="/careers" className="hover:text-[#FF6B00]">Careers</Link></li>
                <li><Link href="/robotics-club" className="hover:text-[#FF6B00]">Tamizh Robotics Club</Link></li>
                <li><Link href="/contact" className="hover:text-[#FF6B00]">Contact &amp; RFQ Desk</Link></li>
              </ul>
            </div>
          </div>

          {/* Mobile Accordions */}
          <div className="lg:hidden space-y-3">
            <div className="space-y-2 pb-4 border-b border-slate-100">
              <Link href="/" className="flex items-center gap-3">
                <Image src="/logo/TTRC LOGO.png" alt="Tamizh Tech" width={36} height={36} />
                <div className="flex flex-col leading-none">
                  <span className="text-base font-extrabold text-[#002B66]">
                    TAMIZH <span className="text-[#FF6B00]">TECH</span>
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-[0.14em] text-slate-500 mt-0.5">
                    Private Limited
                  </span>
                </div>
              </Link>
              <p className="text-xs text-slate-600">Engineering What&apos;s Next. — Coimbatore, Tamil Nadu, India.</p>
            </div>

            {[
              {
                key: "services",
                title: "Engineering & Manufacturing",
                links: [
                  { label: "PCB Fabrication & Assembly", href: "/services/pcb-design-fabrication-assembly" },
                  { label: "3D Printing", href: "/services/3d-printing" },
                  { label: "SS 304/316 Laser Cutting", href: "/services/laser-cutting" },
                  { label: "Embedded Systems", href: "/embedded-systems-coimbatore" },
                  { label: "Industrial Automation", href: "/services/industrial-automation" },
                  { label: "Product Development", href: "/services/product-development" },
                ],
              },
              {
                key: "rd",
                title: "R&D & Resources",
                links: [
                  { label: "DECA Poultry Robot (R&D)", href: "/research-and-development/deca" },
                  { label: "Research & Development", href: "/research-and-development" },
                  { label: "Technical Knowledge Centre", href: "/blog" },
                  { label: "Engineering Projects", href: "/projects" },
                  { label: "Case Studies", href: "/case-studies" },
                ],
              },
              {
                key: "company",
                title: "Company",
                links: [
                  { label: "About Tamizh Tech", href: "/about" },
                  { label: "Leadership & Team", href: "/team" },
                  { label: "Industries Served", href: "/industries" },
                  { label: "Careers", href: "/careers" },
                  { label: "Tamizh Robotics Club", href: "/robotics-club" },
                  { label: "Contact", href: "/contact" },
                ],
              },
            ].map((section) => (
              <div key={section.key} className="border-b border-slate-100 pb-2">
                <button
                  type="button"
                  onClick={() => toggleAccordion(section.key)}
                  className="flex items-center justify-between w-full py-2 text-xs font-bold uppercase tracking-wider text-[#002B66]"
                >
                  <span>{section.title}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openAccordions[section.key] ? "rotate-180" : ""}`} />
                </button>
                {openAccordions[section.key] && (
                  <ul className="pt-1 pb-2 pl-2 space-y-2 text-xs text-slate-600">
                    {section.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="hover:text-[#FF6B00]">{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="pt-2">
              <a
                href="https://www.ttrc.store/?utm_source=tamizhtech&utm_medium=website&utm_campaign=mobile_footer_store"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMarketingEvent("store_click", { location: "mobile_footer" })}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002B66] hover:text-[#FF6B00]"
              >
                <span>Visit TTRC Store (ttrc.store)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Request a Quote Band */}
        <div className="bg-slate-50 border-t border-b border-slate-200 py-8">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left space-y-1">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FF6B00]">
                Engineering &amp; Manufacturing Desk
              </span>
              <h2 className="text-xl md:text-2xl font-black text-[#002B66] font-heading">
                Ready to move from concept to manufactured hardware?
              </h2>
              <p className="text-xs text-slate-600">
                Share Gerber, STEP, STL, or DXF files for a direct engineering review from Coimbatore.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openQuote()}
                className="px-6 py-3 bg-[#FF6B00] hover:bg-[#E05E00] text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-sm transition-colors cursor-pointer"
              >
                Request a Quote
              </button>
              <a
                href="https://wa.me/918148045030?text=Hi%20Tamizh%20Tech,%20I%20would%20like%20to%20discuss%20an%20engineering%20or%20manufacturing%20requirement."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMarketingEvent("whatsapp_click", { location: "footer" })}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-slate-100 text-[#002B66] border border-slate-300 font-semibold text-xs rounded-full transition-colors"
              >
                <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Details & Social */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-600">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-y-2 gap-x-6 text-center md:text-left">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  <span><strong className="text-[#002B66]">Headquarters:</strong> Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam, Coimbatore, Tamil Nadu 641107, India</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span><strong className="text-slate-600">Registered Office:</strong> DNo 14/34, Kalarpatti, Idappadi, Salem, Tamil Nadu 637101, India</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FF6B00] shrink-0" />
                <a
                  href="tel:+918148045030"
                  onClick={() => trackMarketingEvent("phone_click", { location: "footer" })}
                  className="hover:text-[#FF6B00]"
                >
                  +91 81480 45030
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FF6B00] shrink-0" />
                <a
                  href="mailto:tamizhtechpvtltd@gmail.com"
                  onClick={() => trackMarketingEvent("email_click", { location: "footer" })}
                  className="hover:text-[#FF6B00]"
                >
                  tamizhtechpvtltd@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={
                      item.label === "WhatsApp"
                        ? () => trackMarketingEvent("whatsapp_click", { location: "footer_social" })
                        : undefined
                    }
                    className="w-8 h-8 rounded-full bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-orange-200 flex items-center justify-center text-slate-600 hover:text-[#FF6B00] transition-colors"
                    aria-label={item.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="border-t border-slate-200 bg-slate-50 py-4 text-[11px] text-slate-500">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              © 2026 TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878). All rights reserved.
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy" className="hover:text-[#FF6B00]">Privacy Policy</Link>
              <span className="text-slate-300">•</span>
              <Link href="/terms" className="hover:text-[#FF6B00]">Terms &amp; Conditions</Link>
              <span className="text-slate-300">•</span>
              <Link href="/cookies" className="hover:text-[#FF6B00]">Cookie Policy</Link>
              <span className="text-slate-300">•</span>
              <Link href="/sitemap.xml" className="hover:text-[#FF6B00]">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>

      {isQuoteOpen && <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} defaultService={quoteService} />}
    </>
  );
}
