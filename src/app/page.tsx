import { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Tamizh Tech | Hardware Engineering & Robotics | India",
  description:
    "Tamizh Tech is a Coimbatore robotics and hardware engineering company offering PCB manufacturing, embedded systems, prototyping and product development.",
  alternates: {
    canonical: "https://www.tamizhtech.in",
  },
  openGraph: {
    title: "Tamizh Tech | Hardware Engineering & Robotics | India",
    description:
      "Tamizh Tech is a Coimbatore robotics and hardware engineering company offering PCB manufacturing, embedded systems, prototyping and product development.",
    url: "https://www.tamizhtech.in",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    images: [
      {
        url: "/logo/banner.png",
        width: 1200,
        height: 630,
        alt: "Tamizh Tech — Engineering What's Next.",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tamizh Tech | Hardware Engineering & Robotics | India",
    description:
      "Tamizh Tech is a Coimbatore-based robotics and hardware engineering company providing PCB manufacturing, embedded systems, rapid prototyping and custom product development.",
    images: ["/logo/banner.png"],
  },
};

export default function Home() {
  return <HomeClient />;
}
