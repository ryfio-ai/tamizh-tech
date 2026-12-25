import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industrial Automation Company Coimbatore | Tamizh Tech",
  description: "Industrial automation solutions in Coimbatore including PLC systems, custom machinery, and IoT monitoring for factories. Request a quote.",
  alternates: {
    canonical: "https://www.tamizhtech.in/industrial-automation-coimbatore",
  },
  openGraph: {
    title: "Industrial Automation Company Coimbatore | Tamizh Tech",
    description: "Industrial automation solutions in Coimbatore including PLC systems, custom machinery, and IoT monitoring for factories. Request a quote.",
    url: "https://www.tamizhtech.in/industrial-automation-coimbatore",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Tech Industrial Automation Coimbatore" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Automation Company Coimbatore | Tamizh Tech",
    description: "PLC systems, custom automation, and IoT monitoring from Coimbatore.",
    images: ["/logo/banner.png"],
  },
};

export default function IndustrialAutomationCoimbatoreLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
