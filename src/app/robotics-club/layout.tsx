import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tamizh Robotics Club | Coimbatore Community | Tamizh Tech",
  description: "Join Tamizh Robotics Club in Coimbatore for robotics competitions, hands-on hardware building, and maker collaboration. Apply for membership.",
  alternates: {
    canonical: "https://www.tamizhtech.in/robotics-club",
  },
  openGraph: {
    title: "Tamizh Robotics Club | Coimbatore Community | Tamizh Tech",
    description: "Join Tamizh Robotics Club in Coimbatore for robotics competitions, hands-on hardware building, and maker collaboration.",
    url: "https://www.tamizhtech.in/robotics-club",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Robotics Club Community" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tamizh Robotics Club | Coimbatore Community | Tamizh Tech",
    description: "Join Tamizh Robotics Club for robotics building and competition collaboration.",
    images: ["/logo/banner.png"],
  },
};

export default function RoboticsClubLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
