import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Robotics Lab Setup for Engineering Colleges & Universities | Tamizh Tech",
  description:
    "Empower your engineering department with Center of Excellence (CoE) robotics labs, faculty development programs, competition mentorship, and curriculum-aligned hardware in Coimbatore, Tamil Nadu.",
  alternates: {
    canonical: "https://www.tamizhtech.in/colleges",
  },
  openGraph: {
    title: "Robotics Lab Setup for Engineering Colleges & Universities | Tamizh Tech",
    description:
      "Turnkey robotics laboratories, institutional MoUs, technical symposium equipment, and faculty development programs across Tamil Nadu & India.",
    url: "https://www.tamizhtech.in/colleges",
    type: "website",
    images: [{ url: "/gallery/7.jpg", width: 1200, height: 630, alt: "Collegiate Robotics Center of Excellence" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robotics Lab Setup for Engineering Colleges | Tamizh Tech",
    description:
      "Turnkey robotics laboratories, institutional MoUs, and competition equipment for engineering institutions.",
    images: ["/gallery/7.jpg"],
  },
};

export default function CollegesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
