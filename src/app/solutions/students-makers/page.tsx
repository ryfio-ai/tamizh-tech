import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { b2bSolutions } from "@/data/b2bSolutions";
import { SolutionPageTemplate } from "@/components/solutions/SolutionPageTemplate";

const solution = b2bSolutions["students-makers"];

export const metadata: Metadata = {
  title: solution.seo.title,
  description: solution.seo.description,
  alternates: {
    canonical: solution.seo.canonical,
  },
  openGraph: {
    title: solution.seo.title,
    description: solution.seo.description,
    url: solution.seo.canonical,
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    images: [
      {
        url: solution.hero.image,
        width: 1200,
        height: 630,
        alt: solution.hero.imageAlt,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: solution.seo.title,
    description: solution.seo.description,
    images: [solution.hero.image],
  },
};

export default function StudentsMakersSolutionPage() {
  if (!solution) return notFound();
  return <SolutionPageTemplate solution={solution} />;
}
