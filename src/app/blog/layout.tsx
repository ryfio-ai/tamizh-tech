import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Robotics & Engineering Technical Blog | Tamizh Tech",
  description:
    "Engineering guides, robotics tutorials, PLC vs SCADA comparisons, PCB design principles, and competition robotics setup by Tamizh Tech engineers in Coimbatore.",
  alternates: {
    canonical: "https://www.tamizhtech.in/blog",
  },
  openGraph: {
    title: "Robotics & Engineering Technical Blog | Tamizh Tech",
    description: "Read engineering briefs, project writeups, and technical tutorials from Tamizh Tech.",
    url: "https://www.tamizhtech.in/blog",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Tech Technical Logbook" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robotics & Engineering Technical Blog | Tamizh Tech",
    description: "Engineering guides and technical tutorials from Tamizh Tech.",
    images: ["/logo/banner.png"],
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
