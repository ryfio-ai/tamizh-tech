"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  manufacturingMenu,
  rdMenu,
  resourcesMenu,
  companyDropdown,
  officialStoreLink,
} from "@/data/navigation";
import { trackMarketingEvent } from "@/lib/analytics";

const SearchModal = dynamic(
  () => import("@/components/search/SearchModal").then((m) => m.SearchModal),
  { ssr: false }
);
const QuoteModal = dynamic(
  () => import("@/components/forms/QuoteModal").then((m) => m.QuoteModal),
  { ssr: false }
);

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setActiveMenu(null);
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isNavActive = (key: string) => {
    if (key === "Home" && pathname === "/") return true;
    if (
      key === "Manufacturing" &&
      (pathname.startsWith("/services") ||
        pathname.startsWith("/embedded-systems-coimbatore") ||
        pathname.startsWith("/pcb-assembly-tamil-nadu") ||
        pathname.startsWith("/industrial-automation-coimbatore"))
    ) {
      return true;
    }
    if (key === "Industries" && (pathname.startsWith("/industries") || pathname.startsWith("/solutions"))) {
      return true;
    }
    if (key === "R&D" && (pathname.startsWith("/research-and-development") || pathname.startsWith("/robotics"))) {
      return true;
    }
    if (key === "Resources" && (pathname.startsWith("/blog") || pathname.startsWith("/projects") || pathname.startsWith("/case-studies"))) {
      return true;
    }
    if (key === "Company" && (pathname.startsWith("/about") || pathname.startsWith("/team") || pathname.startsWith("/robotics-club"))) {
      return true;
    }
    if (key === "Careers" && pathname.startsWith("/careers")) return true;
    if (key === "Contact" && pathname.startsWith("/contact")) return true;
    return false;
  };

  const openQuote = (serviceId?: string) => {
    trackMarketingEvent("quote_modal_open", { location: "navbar" });
    setQuoteService(serviceId);
    setIsQuoteOpen(true);
    setActiveMenu(null);
    setIsOpen(false);
  };

  const navButtonClass = (active: boolean) =>
    `flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap ${
      active
        ? "text-[#C2410C] bg-orange-50"
        : "text-[#002B66] hover:text-[#C2410C] hover:bg-slate-50"
    }`;

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-200 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-slate-200 shadow-sm"
            : "bg-white border-slate-200/80"
        }`}
      >
        <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8 gap-3">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] rounded-lg"
          >
            <Image
              src="/logo/TTRC LOGO.png"
              alt=""
              width={36}
              height={36}
              className="object-contain"
              priority
            />
            <div className="flex flex-col leading-none">
              <span className="text-sm font-extrabold tracking-tight text-[#002B66]">
                TAMIZH <span className="text-[#C2410C]">TECH</span>
              </span>
              <span className="text-[7.5px] font-bold uppercase tracking-[0.14em] text-slate-500 mt-0.5">
                Private Limited
              </span>
            </div>
          </Link>

          {/* Desktop Corporate Navigation */}
          <nav
            className="hidden xl:flex items-center gap-0.5"
            aria-label="Primary Navigation"
          >
            <Link href="/" className={navButtonClass(isNavActive("Home"))}>
              Home
            </Link>

            <Link href="/#products" className={navButtonClass(false)}>
              Products
            </Link>

            {/* Engineering & Manufacturing */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("Manufacturing")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "Manufacturing" ? null : "Manufacturing")}
                aria-expanded={activeMenu === "Manufacturing"}
                aria-controls="manufacturing-menu"
                className={navButtonClass(isNavActive("Manufacturing") || activeMenu === "Manufacturing")}
              >
                <span>Engineering &amp; Mfg</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === "Manufacturing" ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {activeMenu === "Manufacturing" && (
                  <motion.div
                    id="manufacturing-menu"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    className="absolute top-full left-0 pt-2 w-[360px] z-50"
                  >
                    <div className="bg-white border border-slate-200 rounded-2xl shadow-xl p-3">
                      <div className="flex items-center justify-between px-2.5 pb-2 mb-2 border-b border-slate-100">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                          {manufacturingMenu.heading}
                        </span>
                        <Link
                          href={manufacturingMenu.viewAllHref}
                          className="text-[11px] font-bold text-[#FF6A00] hover:underline"
                        >
                          {manufacturingMenu.viewAllLabel} →
                        </Link>
                      </div>
                      <div className="space-y-0.5">
                        {manufacturingMenu.items.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="block px-2.5 py-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#002B66] group-hover:text-[#FF6A00] transition-colors">
                                {item.label}
                              </span>
                              {item.badge && (
                                <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-orange-50 text-[#FF6A00]">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-500 block mt-0.5">
                              {item.desc}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/industries" className={navButtonClass(isNavActive("Industries"))}>
              Industries
            </Link>

            {/* Research & Development */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("R&D")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "R&D" ? null : "R&D")}
                aria-expanded={activeMenu === "R&D"}
                aria-controls="rd-menu"
                className={navButtonClass(isNavActive("R&D") || activeMenu === "R&D")}
              >
                <span>R&amp;D</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === "R&D" ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {activeMenu === "R&D" && (
                  <motion.div
                    id="rd-menu"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    className="absolute top-full left-0 pt-2 w-[320px] z-50"
                  >
                    <div className="bg-white border border-slate-200 rounded-2xl shadow-xl p-3">
                      <div className="flex items-center justify-between px-2.5 pb-2 mb-2 border-b border-slate-100">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                          {rdMenu.heading}
                        </span>
                        <Link
                          href={rdMenu.viewAllHref}
                          className="text-[11px] font-bold text-[#FF6A00] hover:underline"
                        >
                          {rdMenu.viewAllLabel} →
                        </Link>
                      </div>
                      <div className="space-y-0.5">
                        {rdMenu.items.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="block px-2.5 py-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#002B66] group-hover:text-[#FF6A00] transition-colors">
                                {item.label}
                              </span>
                              {item.badge && (
                                <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-[#002B66] text-white">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-500 block mt-0.5">
                              {item.desc}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resources */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("Resources")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "Resources" ? null : "Resources")}
                aria-expanded={activeMenu === "Resources"}
                aria-controls="resources-menu"
                className={navButtonClass(isNavActive("Resources") || activeMenu === "Resources")}
              >
                <span>Resources</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === "Resources" ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {activeMenu === "Resources" && (
                  <motion.div
                    id="resources-menu"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    className="absolute top-full left-0 pt-2 w-[300px] z-50"
                  >
                    <div className="bg-white border border-slate-200 rounded-2xl shadow-xl p-3 space-y-0.5">
                      {resourcesMenu.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block px-2.5 py-2 rounded-xl hover:bg-slate-50 transition-colors group"
                        >
                          <span className="text-xs font-bold text-[#002B66] group-hover:text-[#FF6A00] transition-colors block">
                            {item.label}
                          </span>
                          <span className="text-[11px] text-slate-500 block mt-0.5">
                            {item.desc}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Company */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("Company")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "Company" ? null : "Company")}
                aria-expanded={activeMenu === "Company"}
                aria-controls="company-menu"
                className={navButtonClass(isNavActive("Company") || activeMenu === "Company")}
              >
                <span>Company</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === "Company" ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {activeMenu === "Company" && (
                  <motion.div
                    id="company-menu"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    className="absolute top-full right-0 pt-2 w-[290px] z-50"
                  >
                    <div className="bg-white border border-slate-200 rounded-2xl shadow-xl p-3 space-y-0.5">
                      {companyDropdown.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block px-2.5 py-2 rounded-xl hover:bg-slate-50 transition-colors group"
                        >
                          <span className="text-xs font-bold text-[#002B66] group-hover:text-[#FF6A00] transition-colors block">
                            {item.label}
                          </span>
                          <span className="text-[11px] text-slate-500 block mt-0.5">
                            {item.desc}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/careers" className={navButtonClass(isNavActive("Careers"))}>
              Careers
            </Link>

            <Link href="/contact" className={navButtonClass(isNavActive("Contact"))}>
              Contact
            </Link>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-[#002B66] bg-slate-100 hover:bg-slate-200/80 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6A00]"
              aria-label="Open global search"
              title="Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <a
              href={officialStoreLink.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackMarketingEvent("store_click", { location: "navbar" })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#002B66] hover:text-[#FF6A00] border border-slate-300 hover:border-[#FF6A00] rounded-full transition-colors whitespace-nowrap"
            >
              <span>TTRC Store</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              type="button"
              onClick={() => openQuote()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-xs transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex xl:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-slate-600 hover:text-[#002B66] rounded-full hover:bg-slate-100"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#002B66] rounded-full hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#FF6A00]"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 xl:hidden"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 h-full w-[340px] max-w-[88vw] bg-white border-l border-slate-200 shadow-2xl z-50 xl:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-100">
                <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                  <Image src="/logo/TTRC LOGO.png" alt="Tamizh Tech" width={30} height={30} />
                  <span className="font-extrabold text-[#002B66] text-sm">
                    TAMIZH <span className="text-[#FF6A00]">TECH</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full text-slate-500 hover:bg-slate-100"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-1">
                <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-2.5 text-sm font-semibold text-[#002B66] rounded-xl hover:bg-slate-50">
                  Home
                </Link>
                <Link href="/#products" onClick={() => setIsOpen(false)} className="block px-3 py-2.5 text-sm font-semibold text-[#002B66] rounded-xl hover:bg-slate-50">
                  Products
                </Link>

                {/* Engineering & Manufacturing */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "Manufacturing" ? null : "Manufacturing")}
                    className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-semibold text-[#002B66] rounded-xl hover:bg-slate-50"
                  >
                    <span>Engineering &amp; Manufacturing</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileExpanded === "Manufacturing" ? "rotate-180" : ""}`} />
                  </button>
                  {mobileExpanded === "Manufacturing" && (
                    <div className="ml-3 pl-3 border-l border-slate-200 py-1 space-y-1">
                      {manufacturingMenu.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="block px-2 py-1.5 text-xs font-medium text-slate-700 hover:text-[#FF6A00]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link href="/industries" onClick={() => setIsOpen(false)} className="block px-3 py-2.5 text-sm font-semibold text-[#002B66] rounded-xl hover:bg-slate-50">
                  Industries
                </Link>

                {/* R&D */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "R&D" ? null : "R&D")}
                    className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-semibold text-[#002B66] rounded-xl hover:bg-slate-50"
                  >
                    <span>Research &amp; Development</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileExpanded === "R&D" ? "rotate-180" : ""}`} />
                  </button>
                  {mobileExpanded === "R&D" && (
                    <div className="ml-3 pl-3 border-l border-slate-200 py-1 space-y-1">
                      {rdMenu.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="block px-2 py-1.5 text-xs font-medium text-slate-700 hover:text-[#FF6A00]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Resources */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "Resources" ? null : "Resources")}
                    className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-semibold text-[#002B66] rounded-xl hover:bg-slate-50"
                  >
                    <span>Resources</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileExpanded === "Resources" ? "rotate-180" : ""}`} />
                  </button>
                  {mobileExpanded === "Resources" && (
                    <div className="ml-3 pl-3 border-l border-slate-200 py-1 space-y-1">
                      {resourcesMenu.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="block px-2 py-1.5 text-xs font-medium text-slate-700 hover:text-[#FF6A00]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Company */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === "Company" ? null : "Company")}
                    className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-semibold text-[#002B66] rounded-xl hover:bg-slate-50"
                  >
                    <span>Company</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileExpanded === "Company" ? "rotate-180" : ""}`} />
                  </button>
                  {mobileExpanded === "Company" && (
                    <div className="ml-3 pl-3 border-l border-slate-200 py-1 space-y-1">
                      {companyDropdown.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="block px-2 py-1.5 text-xs font-medium text-slate-700 hover:text-[#FF6A00]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link href="/careers" onClick={() => setIsOpen(false)} className="block px-3 py-2.5 text-sm font-semibold text-[#002B66] rounded-xl hover:bg-slate-50">
                  Careers
                </Link>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="block px-3 py-2.5 text-sm font-semibold text-[#002B66] rounded-xl hover:bg-slate-50">
                  Contact
                </Link>

                <div className="pt-3 mt-3 border-t border-slate-100">
                  <a
                    href={officialStoreLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackMarketingEvent("store_click", { location: "mobile_drawer" });
                      setIsOpen(false);
                    }}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-[#002B66] hover:border-[#FF6A00]"
                  >
                    <span>TTRC Store (ttrc.store)</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#FF6A00]" />
                  </a>
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-2">
                <button
                  type="button"
                  onClick={() => openQuote()}
                  className="w-full py-3 bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-sm"
                >
                  Request a Quote
                </button>
                <div className="text-center text-[10px] text-slate-500">
                  TAMIZH TECH PRIVATE LIMITED • Coimbatore
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {isSearchOpen && <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />}
      {isQuoteOpen && <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} defaultService={quoteService} />}
    </>
  );
}
