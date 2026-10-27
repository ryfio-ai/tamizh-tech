import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "STEM Education & Robotics Tinkering Programs India | Tamizh Tech",
  description:
    "Comprehensive STEM curriculum, hands-on robotics workshops, and school tinkering lab infrastructure aligned with NEP 2020 across India.",
  alternates: {
    canonical: "https://www.tamizhtech.in/stem-education-india",
  },
  openGraph: {
    title: "STEM Education & Robotics Tinkering Programs India | Tamizh Tech",
    description: "Hands-on robotics education, experiential STEM learning kits, and school lab setups across India.",
    url: "https://www.tamizhtech.in/stem-education-india",
    type: "website",
    images: [{ url: "/gallery/2.jpg", width: 1200, height: 630, alt: "STEM Education India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "STEM Education & Robotics Tinkering Programs India | Tamizh Tech",
    description: "Hands-on robotics education and school lab setups across India.",
    images: ["/gallery/2.jpg"],
  },
};

export default function StemEducationIndiaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
