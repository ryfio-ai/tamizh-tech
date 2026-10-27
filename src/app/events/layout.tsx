import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events, Bootcamps & Technical Workshops | Tamizh Tech",
  description:
    "Join interactive robotics bootcamps, collegiate symposium workshops, and national championship preparation sessions across Tamil Nadu with Tamizh Tech.",
  alternates: {
    canonical: "https://www.tamizhtech.in/events",
  },
  openGraph: {
    title: "Events, Bootcamps & Technical Workshops | Tamizh Tech",
    description: "Hands-on robotics bootcamps, college competitions, and technical workshops.",
    url: "https://www.tamizhtech.in/events",
    type: "website",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Tech Events" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Events, Bootcamps & Technical Workshops | Tamizh Tech",
    description: "Hands-on robotics bootcamps and college workshops.",
    images: ["/logo/banner.png"],
  },
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
