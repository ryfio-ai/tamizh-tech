"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FileText } from "lucide-react";
import { trackMarketingEvent } from "@/lib/analytics";

export function FloatingWidgets() {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2.5 pointer-events-none items-end">
      <a
        href="https://wa.me/918148045030?text=Hi%20Tamizh%20Tech,%20I%20would%20like%20to%20discuss%20a%20robotics%20or%20hardware%20manufacturing%20requirement."
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackMarketingEvent("whatsapp_click", { location: "floating_widget" })}
        className="flex items-center justify-end h-11 rounded-l-full bg-[#25D366] text-white shadow-md hover:shadow-lg transition-all duration-200 hover:pl-5 pl-3 pr-3.5 group pointer-events-auto cursor-pointer max-w-[46px] hover:max-w-[200px] overflow-hidden"
        aria-label="Chat on WhatsApp"
      >
        <span className="text-xs font-bold uppercase tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 mr-2.5 font-sans">
          WhatsApp
        </span>
        <FaWhatsapp className="w-5 h-5 shrink-0" />
      </a>

      <Link
        href="/contact"
        className="flex items-center justify-end h-11 rounded-l-full bg-[#002B66] hover:bg-[#FF6A00] text-white shadow-md hover:shadow-lg transition-all duration-200 hover:pl-5 pl-3 pr-3.5 group pointer-events-auto cursor-pointer max-w-[46px] hover:max-w-[210px] overflow-hidden"
        aria-label="Request a Quote"
      >
        <span className="text-xs font-bold uppercase tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 mr-2.5 font-sans">
          Request Quote
        </span>
        <FileText className="w-4 h-4 shrink-0" />
      </Link>
    </div>
  );
}
