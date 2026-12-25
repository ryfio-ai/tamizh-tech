import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Robotics Engineer Jobs in Coimbatore | Tamizh Tech Careers",
  description: "Explore robotics engineer jobs and embedded systems developer roles in Coimbatore at TAMIZH TECH PRIVATE LIMITED. Apply for open positions.",
  alternates: {
    canonical: "https://www.tamizhtech.in/careers",
  },
  openGraph: {
    title: "Robotics Engineer Jobs in Coimbatore | Tamizh Tech Careers",
    description: "Explore robotics engineer jobs and embedded systems developer roles in Coimbatore at TAMIZH TECH PRIVATE LIMITED. Apply for open positions.",
    url: "https://www.tamizhtech.in/careers",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Tech Careers and Engineering Roles" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robotics Engineer Jobs in Coimbatore | Tamizh Tech Careers",
    description: "Explore robotics and embedded systems engineering roles in Coimbatore.",
    images: ["/logo/banner.png"],
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
