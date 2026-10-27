import type { Metadata } from "next";
import RoboticsCompetitionsClient from "./RoboticsCompetitionsClient";
import { BreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Engineering College Robotics Competitions Guide India | Tamizh Tech",
  description:
    "Master tournament guide for college tech fests and national championships in India: Line Follower, Robo Race, Robo Soccer, Robo Sumo, and combat robotics setup.",
  keywords: [
    "robotics competitions india",
    "engineering college robotics competitions",
    "college tech fest robotics",
    "line follower competition",
    "robo race competition",
    "robo soccer competition",
    "robo sumo tournament",
    "robotics competition coimbatore",
    "robotics competition chennai",
    "tamil nadu robotics competition"
  ],
  alternates: {
    canonical: "https://www.tamizhtech.in/robotics-competitions",
  },
  openGraph: {
    title: "Engineering College Robotics Competitions Guide India | Tamizh Tech",
    description:
      "Master tournament guide for collegiate tech fests, arena rulebooks, motor sizing, and competition kit setup in India.",
    url: "https://www.tamizhtech.in/robotics-competitions",
    type: "website",
    siteName: "Tamizh Tech Robotics Company",
    locale: "en_IN",
    images: [
      {
        url: "https://www.tamizhtech.in/gallery/1.jpg",
        width: 1200,
        height: 630,
        alt: "Robotics Competitions Tamizh Tech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering College Robotics Competitions Guide | Tamizh Tech",
    description:
      "Master tournament guide for collegiate tech fests, arena rulebooks, and competition kit setup in India.",
    images: ["https://www.tamizhtech.in/gallery/1.jpg"],
  },
};

export default function RoboticsCompetitionsPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://www.tamizhtech.in" },
    { name: "Robotics Competitions", url: "https://www.tamizhtech.in/robotics-competitions" },
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Engineering College Robotics Competitions Guide",
      "description":
        "Master tournament guide for collegiate robotics competitions across India: Line Follower, Robo Race, Robo Soccer, Robo Sumo, and Robo War.",
      "url": "https://www.tamizhtech.in/robotics-competitions"
    }
  ];

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <RoboticsCompetitionsClient />
    </>
  );
}
