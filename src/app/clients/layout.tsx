import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clients & Partners | Tamizh Tech",
  description:
    "Explore genuine client engagements, engineering collaborations, and partnership opportunities with TAMIZH TECH PRIVATE LIMITED in Coimbatore.",
  alternates: {
    canonical: "https://www.tamizhtech.in/clients",
  },
  openGraph: {
    title: "Clients & Partners | Tamizh Tech",
    description: "Genuine client collaborations and engineering partnerships with Tamizh Tech in Coimbatore.",
    url: "https://www.tamizhtech.in/clients",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Tech Clients and Partners" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clients & Partners | Tamizh Tech",
    description: "Explore engineering collaborations and partnerships with Tamizh Tech.",
    images: ["/logo/banner.png"],
  },
};

export default function ClientsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
