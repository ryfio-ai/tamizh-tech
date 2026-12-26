import { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { FAQSchema } from "@/components/JsonLd";
import { HOME_AEO_FAQS } from "@/data/homeFaqs";

export const metadata: Metadata = {
  title: "Tamizh Tech | Robotics, PCB & Hardware Engineering India",
  description:
    "Tamizh Tech is a Coimbatore-based robotics and hardware engineering company providing PCB design, fabrication, assembly, 3D printing, rapid prototyping and embedded systems development.",
  alternates: {
    canonical: "https://www.tamizhtech.in",
  },
  openGraph: {
    title: "Tamizh Tech | Robotics, PCB & Hardware Engineering India",
    description:
      "Tamizh Tech is a Coimbatore-based robotics and hardware engineering company providing PCB design, fabrication, assembly, 3D printing, rapid prototyping and embedded systems development.",
    url: "https://www.tamizhtech.in",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    images: [
      {
        url: "/logo/banner.png",
        width: 1200,
        height: 630,
        alt: "Tamizh Tech — Engineering What's Next.",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tamizh Tech | Robotics, PCB & Hardware Engineering India",
    description:
      "Tamizh Tech is a Coimbatore-based robotics and hardware engineering company providing PCB design, fabrication, assembly, 3D printing, rapid prototyping and embedded systems development.",
    images: ["/logo/banner.png"],
  },
};

export default function Home() {
  return (
    <>
      <FAQSchema
        faqs={HOME_AEO_FAQS.map((item) => ({
          q: item.question,
          a: item.answer,
        }))}
      />
      <HomeClient />
    </>
  );
}
