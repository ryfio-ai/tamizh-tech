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
    default: "Tamizh Tech | Robotics, PCB & Hardware Engineering India",
    template: "%s | Tamizh Tech",
  },
  description:
    "Tamizh Tech is a Coimbatore-based robotics and hardware engineering company providing PCB design, fabrication, assembly, 3D printing, rapid prototyping and embedded systems development.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/logo/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  authors: [{ name: "TAMIZH TECH PRIVATE LIMITED" }],
  creator: "TAMIZH TECH PRIVATE LIMITED",
  publisher: "TAMIZH TECH PRIVATE LIMITED",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.tamizhtech.in",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    title: "Tamizh Tech | Hardware Engineering & Robotics | India",
    description:
      "Tamizh Tech is a Coimbatore-based robotics and hardware engineering company providing PCB manufacturing, embedded systems, rapid prototyping and custom product development.",
    images: [{ url: "/logo/banner.png", width: 1200, height: 630, alt: "Tamizh Tech — Engineering What's Next." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tamizh Tech | Hardware Engineering & Robotics | India",
    description: "Engineering What's Next. Robotics, Hardware Engineering & Advanced Manufacturing.",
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
        {/* Ahrefs Web Analytics */}
        <script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="Pt4/IjwoF3VLv6xyMqg/QQ"
          async
        />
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
