import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PCB, 3D Printing & SS Laser Cutting | Coimbatore | Tamizh Tech",
  description:
    "Turnkey PCB fabrication and assembly, FDM/SLA 3D printing, SS 304/316 laser cutting, embedded systems, and industrial automation in Coimbatore.",
  alternates: {
    canonical: "https://www.tamizhtech.in/services",
  },
  openGraph: {
    title: "PCB, 3D Printing & SS Laser Cutting | Coimbatore | Tamizh Tech",
    description:
      "Turnkey PCB fabrication and assembly, FDM/SLA 3D printing, SS 304/316 laser cutting, embedded systems, and industrial automation in Coimbatore.",
    url: "https://www.tamizhtech.in/services",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/pcb.jpg", width: 1200, height: 630, alt: "Tamizh Tech PCB Fabrication and Engineering Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PCB, 3D Printing & SS Laser Cutting | Coimbatore | Tamizh Tech",
    description:
      "Turnkey PCB assembly, rapid 3D printing, SS 304/316 laser cutting, and automation in Coimbatore.",
    images: ["/pcb.jpg"],
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
