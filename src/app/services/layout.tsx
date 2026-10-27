import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PCB Fabrication, 3D Printing & Laser Cutting Services in Coimbatore | Tamizh Tech",
  description: "Comprehensive engineering services in Coimbatore: turnkey PCB design & PCBA fabrication, high-precision 3D printing (PLA/PETG/TPU), stainless steel fiber laser cutting, and industrial automation. Fast prototype turnaround.",
  keywords: [
    "pcb fabrication service coimbatore",
    "pcb assembly service india",
    "turnkey pcba prototyping",
    "custom pcb design coimbatore",
    "smd pcb assembly",
    "3d printing services coimbatore",
    "rapid prototyping coimbatore",
    "stainless steel laser cutting coimbatore",
    "fiber laser sheet metal cutting",
    "industrial automation coimbatore",
    "robotics engineering coimbatore",
    "fr4 circuit board fabrication"
  ],
  alternates: {
    canonical: "https://www.tamizhtech.in/services",
  },
  openGraph: {
    title: "PCB Fabrication, 3D Printing & Laser Cutting Services in Coimbatore | Tamizh Tech",
    description: "Turnkey PCB design & PCBA fabrication, high-precision 3D printing, stainless steel fiber laser cutting, and industrial automation in Coimbatore.",
    url: "https://www.tamizhtech.in/services",
    type: "website",
    images: [{ url: "/pcb.jpg", width: 1200, height: 630, alt: "Tamizh Tech PCB Fabrication and Engineering Services" }]
  }
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
