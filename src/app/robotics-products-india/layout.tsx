import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Robotics Products & Competition Kits India | Tamizh Tech",
  description:
    "Explore competition-grade robotics hardware, Line Follower components, 112mm buggy wheels, high-torque DC motors, and STEM kits distributed across India from Coimbatore.",
  alternates: {
    canonical: "https://www.tamizhtech.in/robotics-products-india",
  },
  openGraph: {
    title: "Robotics Products & Competition Kits India | Tamizh Tech",
    description:
      "Engineered robotics kits, competition chassis, high-traction wheels, and FlySky radio gear for colleges, schools, and makers across India.",
    url: "https://www.tamizhtech.in/robotics-products-india",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Robotics Products India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robotics Products & Competition Kits India | Tamizh Tech",
    description: "Competition robot platforms and STEM hardware distributed across India.",
    images: ["/logo/banner.png"],
  },
};

export default function RoboticsProductsIndiaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
