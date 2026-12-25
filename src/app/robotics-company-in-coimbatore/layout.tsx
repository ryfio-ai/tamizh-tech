import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Robotics Company in Coimbatore | Hardware & R&D | Tamizh Tech",
  description:
    "Coimbatore-based robotics and hardware engineering company developing robotics products, custom automation, PCB assembly, 3D printing and SS304/316 laser cutting.",
  alternates: {
    canonical: "https://www.tamizhtech.in/robotics-company-in-coimbatore",
  },
  openGraph: {
    title: "Robotics Company in Coimbatore | Hardware & R&D | Tamizh Tech",
    description:
      "Coimbatore-based robotics and hardware engineering company developing robotics products, custom automation, PCB assembly, 3D printing and SS304/316 laser cutting.",
    url: "https://www.tamizhtech.in/robotics-company-in-coimbatore",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Tech Robotics Coimbatore" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robotics Company in Coimbatore | Hardware & R&D | Tamizh Tech",
    description:
      "Robotics R&D, hardware engineering, PCB assembly, 3D printing, and SS304/316 laser cutting in Coimbatore.",
    images: ["/logo/banner.png"],
  },
};

export default function RoboticsCompanyCoimbatoreLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
