import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FestFind Live Event Map | Technical Symposiums | Tamizh Tech",
  description:
    "Discover robotics championships, hackathons, and technical symposiums across engineering institutions in Tamil Nadu.",
  alternates: {
    canonical: "https://www.tamizhtech.in/festfind",
  },
  openGraph: {
    title: "FestFind Live Event Map | Technical Symposiums | Tamizh Tech",
    description: "Discover robotics championships and hackathons across Tamil Nadu.",
    url: "https://www.tamizhtech.in/festfind",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "FestFind Event Map" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FestFind Live Event Map | Tamizh Tech",
    description: "Discover robotics events and hackathons across Tamil Nadu.",
    images: ["/logo/banner.png"],
  },
};

export default function FestFindLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
