import { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "TamizhTech – PCB, 3D Printing & Laser Cutting | Coimbatore",
  description:
    "PCB assembly, 3D printing and SS laser cutting under one roof in Coimbatore. Prototype to production, Pan-India delivery. Get a quote today.",
  alternates: {
    canonical: "https://www.tamizhtech.in",
  },
  openGraph: {
    title: "TamizhTech – PCB, 3D Printing & Laser Cutting | Coimbatore",
    description:
      "PCB assembly, 3D printing and SS laser cutting under one roof in Coimbatore. Prototype to production, Pan-India delivery. Get a quote today.",
    url: "https://www.tamizhtech.in",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    images: [
      {
        url: "/logo/banner.png",
        width: 1200,
        height: 630,
        alt: "TamizhTech Electronics & Robotics Manufacturing Coimbatore",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TamizhTech – PCB, 3D Printing & Laser Cutting | Coimbatore",
    description:
      "PCB assembly, 3D printing and SS laser cutting under one roof in Coimbatore. Prototype to production, Pan-India delivery. Get a quote today.",
    images: ["/logo/banner.png"],
  },
};

export default function Home() {
  return <HomeClient />;
}
