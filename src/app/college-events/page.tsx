import type { Metadata } from "next";
import CollegeEventsClient from "./CollegeEventsClient";
import { BreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "College Tech Fests & Engineering Symposium Robotics Equipment | Tamizh Tech",
  description:
    "Robotics kits, competition track setup, obstacle courses, and hands-on workshops for engineering college symposiums and tech fests in Coimbatore, Chennai, and Tamil Nadu.",
  keywords: [
    "college tech fests robotics",
    "engineering college symposiums robotics",
    "robotics competition equipment for colleges",
    "line follower event kit",
    "robo race event requirements",
    "robotics workshop for engineering college",
    "college tech fest coimbatore",
    "college symposium chennai",
    "tamil nadu engineering tech fest",
    "bulk robotics kits for colleges"
  ],
  alternates: {
    canonical: "https://www.tamizhtech.in/college-events",
  },
  openGraph: {
    title: "College Tech Fests & Engineering Symposium Robotics Equipment | Tamizh Tech",
    description:
      "Hardware kits, competition tracks, and workshop mentoring for university technical festivals across Tamil Nadu.",
    url: "https://www.tamizhtech.in/college-events",
    type: "website",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    images: [
      {
        url: "https://www.tamizhtech.in/gallery/7.jpg",
        width: 1200,
        height: 630,
        alt: "College Events and Technical Symposiums Tamizh Tech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "College Tech Fests & Engineering Symposiums | Tamizh Tech",
    description:
      "Hardware kits, competition tracks, and workshop mentoring for university technical festivals across Tamil Nadu.",
    images: ["https://www.tamizhtech.in/gallery/7.jpg"],
  },
};

export default function CollegeEventsPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://www.tamizhtech.in" },
    { name: "College Events", url: "https://www.tamizhtech.in/college-events" },
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "College Tech Fest & Symposium Robotics Support",
      "description":
        "Robotics kits, competition track setup, obstacle courses, and hands-on workshops for engineering college symposiums.",
      "provider": {
        "@type": "LocalBusiness",
        "name": "TAMIZH TECH PRIVATE LIMITED",
        "telephone": "+918148045030",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641107",
          "addressCountry": "IN"
        }
      },
      "areaServed": [
        { "@type": "City", "name": "Coimbatore" },
        { "@type": "City", "name": "Chennai" },
        { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
        { "@type": "Country", "name": "India" }
      ],
      "url": "https://www.tamizhtech.in/college-events"
    }
  ];

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <CollegeEventsClient />
    </>
  );
}
