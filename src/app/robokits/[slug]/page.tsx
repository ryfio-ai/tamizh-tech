import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { robokitsList, getRoboKitBySlug } from "@/data/robokitsData";
import RoboKitClient from "./RoboKitClient";
import { BreadcrumbSchema } from "@/components/JsonLd";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return robokitsList.map((k) => ({
    slug: k.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const kit = getRoboKitBySlug(slug);
  if (!kit) return {};

  const canonicalUrl = `https://www.tamizhtech.in/robokits/${kit.slug}`;

  return {
    title: kit.metaTitle,
    description: kit.metaDescription,
    keywords: [kit.primaryKeyword, ...kit.secondaryKeywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: kit.metaTitle,
      description: kit.metaDescription,
      url: canonicalUrl,
      type: "website",
      siteName: "Tamizh Tech Robotics Company",
      locale: "en_IN",
      images: [
        {
          url: kit.image.startsWith("http") ? kit.image : `https://www.tamizhtech.in${kit.image}`,
          width: 1200,
          height: 630,
          alt: kit.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: kit.metaTitle,
      description: kit.metaDescription,
      images: [kit.image.startsWith("http") ? kit.image : `https://www.tamizhtech.in${kit.image}`],
    },
  };
}

export default async function RoboKitDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const kit = getRoboKitBySlug(slug);

  if (!kit) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", url: "https://www.tamizhtech.in" },
    { name: "RoboKits", url: "https://www.tamizhtech.in/robokits" },
    { name: kit.title, url: `https://www.tamizhtech.in/robokits/${kit.slug}` },
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": kit.title,
      "description": kit.summary,
      "image": `https://www.tamizhtech.in${kit.image}`,
      "brand": {
        "@type": "Brand",
        "name": "Tamizh Tech Robotics"
      },
      "category": kit.category,
      "url": `https://www.tamizhtech.in/robokits/${kit.slug}`
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": kit.faqs.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a,
        },
      })),
    },
  ];

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <RoboKitClient kit={kit} />
    </>
  );
}
