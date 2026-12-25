import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Tamizh Tech | Request an Engineering Quote",
  description:
    "Contact Tamizh Tech in Coimbatore for robotics R&D, PCB fabrication and assembly, 3D printing, SS304/316 laser cutting, embedded systems, and product development.",
  alternates: {
    canonical: "https://www.tamizhtech.in/contact",
  },
  openGraph: {
    title: "Contact Tamizh Tech | Request an Engineering Quote",
    description:
      "Connect with Tamizh Tech's engineering team in Coimbatore for custom hardware manufacturing, PCB assembly, robotics, and automation enquiries.",
    url: "https://www.tamizhtech.in/contact",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Contact Tamizh Tech Coimbatore" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Tamizh Tech | Request an Engineering Quote",
    description:
      "Enquire with Tamizh Tech in Coimbatore for robotics R&D, PCB assembly, 3D printing, and SS304/316 laser cutting.",
    images: ["/logo/banner.png"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
