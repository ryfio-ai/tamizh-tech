import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join Tamizh Robotics Club | Coimbatore | Tamizh Tech",
  description:
    "Apply to join Tamizh Robotics Club in Coimbatore. Connect with robotics builders, makers, and engineers for hands-on prototyping and competition collaboration.",
  alternates: {
    canonical: "https://www.tamizhtech.in/robotics-club/join",
  },
  openGraph: {
    title: "Join Tamizh Robotics Club | Coimbatore | Tamizh Tech",
    description:
      "Connect with robotics builders, makers, and engineers in Coimbatore through Tamizh Robotics Club.",
    url: "https://www.tamizhtech.in/robotics-club/join",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Robotics Club Membership" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Join Tamizh Robotics Club | Coimbatore | Tamizh Tech",
    description:
      "Apply to join Tamizh Robotics Club in Coimbatore for hands-on robotics and hardware collaboration.",
    images: ["/logo/banner.png"],
  },
};

export default function JoinClubLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
