import type { Metadata } from "next";
import RoboKitsHubClient from "./RoboKitsHubClient";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { robokitsList } from "@/data/robokitsData";

export const metadata: Metadata = {
  title: "RoboKits India | Competition Robotics Kits & Engineering Hardware | Tamizh Tech",
  description:
    "Explore tournament-grade RoboKits for college competitions and tech fests: Line Follower Robot, Robo Race, Robo Soccer, Robo Sumo, and Hovercraft kits in Coimbatore, Chennai, and Tamil Nadu.",
  keywords: [
    "robokits",
    "robokits india",
    "line follower robot kit",
    "robo race kit",
    "robo soccer kit",
    "robo sumo kit",
    "hovercraft kit",
    "robotics kits for college students",
    "robotics kits for engineering colleges",
    "robotics competition kits",
    "robotics kit coimbatore",
    "robotics kit chennai",
    "robotics kit tamil nadu"
  ],
  alternates: {
    canonical: "https://www.tamizhtech.in/robokits",
  },
  openGraph: {
    title: "RoboKits India | Competition Robotics Kits & Engineering Hardware | Tamizh Tech",
    description:
      "Tournament-grade robotics hardware, Line Follower kits, 4WD Robo Race platforms, Robo Soccer bots, and college symposium kits from Coimbatore, Tamil Nadu.",
    url: "https://www.tamizhtech.in/robokits",
    type: "website",
    siteName: "Tamizh Tech Robotics Company",
    locale: "en_IN",
    images: [
      {
        url: "https://www.tamizhtech.in/gallery/1.jpg",
        width: 1200,
        height: 630,
        alt: "Competition RoboKits Tamizh Tech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RoboKits India | Competition Robotics Kits | Tamizh Tech",
    description:
      "Tournament-tested Line Follower, Robo Race, Robo Soccer, Robo Sumo, and Hovercraft kits for college competitions.",
    images: ["https://www.tamizhtech.in/gallery/1.jpg"],
  },
};

export default function RoboKitsHubPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://www.tamizhtech.in" },
    { name: "RoboKits", url: "https://www.tamizhtech.in/robokits" },
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Competition RoboKits & Engineering Hardware",
      "description":
        "Tournament-tested robotics kits, high-speed micro-metal drivetrains, and radio control systems engineered for college tech fests.",
      "url": "https://www.tamizhtech.in/robokits",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": robokitsList.map((kit, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": kit.title,
          "url": `https://www.tamizhtech.in/robokits/${kit.slug}`,
        })),
      },
    },
  ];

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <RoboKitsHubClient />
    </>
  );
}
