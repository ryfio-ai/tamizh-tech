import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Tamizh Tech Robotics | Coimbatore Engineering Team",
  description: "Learn about the engineering philosophy, indigenously-milled robotics hardware, and mission of TAMIZH TECH PRIVATE LIMITED in Coimbatore.",
};

export default function AboutTamizhTechLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
