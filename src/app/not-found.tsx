import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Tamizh Tech",
  description: "The page you are looking for does not exist or has been moved.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6 py-24">
      <div className="text-center max-w-lg">
        <div className="mb-8">
          <span className="text-[11px] font-mono font-bold text-[#FF6A00] uppercase tracking-[0.25em] mb-4 block">
            Error 404
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#002B66] tracking-tight leading-none mb-5">
            Page Not Found
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Use the links below to navigate back to Tamizh Tech.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <Button variant="primary" className="gap-2 !bg-[#FF6A00] hover:!bg-[#E05300] text-white rounded-full">
              <Home className="w-4 h-4" /> Back to Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="gap-2 rounded-full">
              <ArrowLeft className="w-4 h-4" /> Contact Engineering Team
            </Button>
          </Link>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-200">
          <p className="text-xs text-slate-600">
            Explore our{" "}
            <Link href="/services" className="text-[#FF6A00] hover:underline font-bold">
              Engineering Services
            </Link>
            ,{" "}
            <Link href="/research-and-development/deca" className="text-[#FF6A00] hover:underline font-bold">
              DECA Poultry Robot (R&amp;D)
            </Link>
            , or visit{" "}
            <a
              href="https://www.ttrc.store/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#002B66] hover:text-[#FF6A00] font-bold"
            >
              TTRC Store
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
