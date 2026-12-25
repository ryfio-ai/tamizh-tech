import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Gallery & Lab Photos | Tamizh Tech",
  description:
    "Photos from Tamizh Tech's robotics engineering, PCB prototyping, 3D printing, and laser cutting work in Coimbatore, Tamil Nadu.",
  alternates: {
    canonical: "https://www.tamizhtech.in/gallery",
  },
  openGraph: {
    title: "Engineering Gallery & Lab Photos | Tamizh Tech",
    description: "Authentic hardware builds, prototyping, and robotics work from Tamizh Tech in Coimbatore.",
    url: "https://www.tamizhtech.in/gallery",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Tech Engineering Gallery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Gallery & Lab Photos | Tamizh Tech",
    description: "Hardware builds and prototyping photos from Tamizh Tech Coimbatore.",
    images: ["/logo/banner.png"],
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
