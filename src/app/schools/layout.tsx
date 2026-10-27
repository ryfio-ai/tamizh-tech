import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "STEM Tinkering & Robotics Lab Setup for Schools | Tamizh Tech",
  description:
    "End-to-end Atal Tinkering Lab (ATL) and STEM robotics laboratory design, equipment supply, curriculum, and teacher training for K-12 schools in Tamil Nadu & India.",
  alternates: {
    canonical: "https://www.tamizhtech.in/schools",
  },
  openGraph: {
    title: "STEM Tinkering & Robotics Lab Setup for Schools | Tamizh Tech",
    description:
      "NEP-2020 and ATL grant compliant tinkering labs with 3D printers, DIY robotics kits, workbenches, and faculty training.",
    url: "https://www.tamizhtech.in/schools",
    type: "website",
    images: [{ url: "/gallery/2.jpg", width: 1200, height: 630, alt: "School STEM Robotics Lab Setup" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "STEM & ATL Robotics Labs for Schools | Tamizh Tech",
    description: "Turnkey STEM tinkering labs, grade 1-12 robotics curriculum, and teacher training.",
    images: ["/gallery/2.jpg"],
  },
};

export default function SchoolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
