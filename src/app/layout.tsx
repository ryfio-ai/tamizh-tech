import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, Noto_Sans_Tamil, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GlobalSiteGraphSchema } from "@/components/JsonLd";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
  fallback: ["system-ui", "Arial"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["system-ui", "Arial"],
  adjustFontFallback: true,
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tamil",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tamizhtech.in"),
  title: {
    default: "Tamizh Tech Robotics | Robotics, STEM & Competition Robots India",
    template: "%s | Tamizh Tech Robotics",
  },
  description:
    "Explore Tamizh Tech Robotics for robotics education, STEM programs, competition robots, robotics kits, components and custom robotics solutions for students, schools, colleges and innovators.",
  keywords: [
    "robotics company Coimbatore",
    "TamizhTech Robotics Company",
    "Robokits India",
    "robotics kits for students",
    "competition robot kits India",
    "PCB fabrication service India",
    "PCB design Coimbatore",
    "turnkey PCB assembly India",
    "SMD PCB assembly Coimbatore",
    "circuit board fabrication Tamil Nadu",
    "rapid 3D printing services Coimbatore",
    "stainless steel laser cutting Coimbatore",
    "fiber laser sheet metal cutting",
    "industrial automation Coimbatore",
    "AI robotics solutions India",
    "robotics course Coimbatore",
    "embedded systems course Tamil",
    "STEM tinkering lab setup",
    "robotics internship Coimbatore",
    "ThiranOli Academy",
    "TTRC Store"
  ],
  icons: {
    icon: [
      { url: "/logo/TTRC LOGO.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: "/logo/TTRC LOGO.png",
  },
  manifest: "/manifest.json",
  authors: [{ name: "TamizhTech Robotics Company" }],
  creator: "TamizhTech Robotics Company",
  publisher: "TamizhTech Robotics Company",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.tamizhtech.in",
    siteName: "TamizhTech Robotics Company",
    title: "TamizhTech Robotics Company — AI, Robotics & Engineering Innovation",
    description:
      "Premier robotics and AI technology company based in Coimbatore. We build the future through engineering innovation.",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "TamizhTech Robotics Company Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TamizhTech Robotics Company",
    description: "AI · Robotics · Drone · IoT · Industrial Automation · STEM",
    images: ["/logo/banner.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://www.tamizhtech.in",
  },
  verification: {
    google: "7g5KeZcS4nwoVQGUS7gpb2JqM1nOLUtq9SQPvxolQNE",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${spaceGrotesk.variable} ${jakarta.variable} ${notoTamil.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-T1RM1F2DEC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer=window.dataLayer||[];
          function gtag(){dataLayer.push(arguments);}
          gtag('js',new Date());
          gtag('config','G-T1RM1F2DEC');
        `}</Script>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+dl:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-W4R5BHLW');`}
        </Script>
        {/* End Google Tag Manager */}
        <meta name="theme-color" content="#FFFFFF" />
        <GlobalSiteGraphSchema />
      </head>
      <body className="font-sans bg-page text-text-primary antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W4R5BHLW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Navbar />
        <main className="flex flex-col min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingWidgets />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
