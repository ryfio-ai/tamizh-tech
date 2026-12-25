import type { Metadata } from "next";
import { commercialServices } from "@/data/commercialServices";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = commercialServices["pcb-design-fabrication-assembly"];

export const metadata: Metadata = {
  title: service.seo.title,
  description: service.seo.description,
  alternates: {
    canonical: `https://www.tamizhtech.in${service.canonicalPath}`,
  },
  openGraph: {
    title: service.seo.title,
    description: service.seo.description,
    url: `https://www.tamizhtech.in${service.canonicalPath}`,
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: service.primaryImage, width: 1200, height: 630, alt: service.h1 }],
  },
  twitter: {
    card: "summary_large_image",
    title: service.seo.title,
    description: service.seo.description,
    images: [service.primaryImage],
  },
};

export default function PcbServicesPage() {
  return <ServicePageTemplate service={service} />;
}
