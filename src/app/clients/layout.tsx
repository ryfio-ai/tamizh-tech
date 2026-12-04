import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clients & Partners | TAMIZH TECH PRIVATE LIMITED",
  description: "15+ enterprise clients and partners across 15+ Indian states. See case studies and explore partnership opportunities with TamizhTech.",
};

export default function ClientsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

