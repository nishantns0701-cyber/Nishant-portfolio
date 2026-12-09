import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  CursorSpotlight,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { CaseStudiesClient } from "@/components/case-studies/CaseStudiesClient";
import { ALL_CASE_STUDIES } from "@/data/case-studies";
import { PERSONAL_INFO } from "@/data/portfolio";

export const metadata: Metadata = {
  title:
    "Digital Marketing Case Studies | Nishant Sharma – SEO & Performance Marketing",
  description:
    "Explore Digital Marketing Case Studies, SEO Case Studies, Technical SEO Projects, LinkedIn Ads Campaign Management, and Google Ads Case Studies by Nishant Sharma across international and domestic clients.",
  keywords: [
    "Digital Marketing Case Studies",
    "SEO Case Studies",
    "SEO Portfolio",
    "Performance Marketing Projects",
    "Google Ads Case Studies",
    "LinkedIn Ads Campaign Management",
    "Technical SEO Projects",
    "Nishant Sharma",
  ],
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    type: "website",
    title:
      "Digital Marketing Case Studies | Nishant Sharma – SEO & Performance Marketing",
    description:
      "SEO, LinkedIn Ads, and Google Ads case studies for Alleaz, Dr. Namita Nadar, Neo Hospital, UNO Minda, Aarvisac, Neptune India Limited, and Neptune Automatic Pvt. Ltd.",
    url: "/case-studies",
  },
};

const caseStudiesJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Digital Marketing Case Studies – Nishant Sharma",
  description:
    "SEO, Performance Marketing, LinkedIn Ads, and Google Ads case studies across international and domestic clients.",
  author: {
    "@type": "Person",
    name: PERSONAL_INFO.name,
    jobTitle: PERSONAL_INFO.shortTitle,
    sameAs: PERSONAL_INFO.linkedin,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: ALL_CASE_STUDIES.map((study, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: study.clientName,
      url: study.websiteUrl,
      description: study.tagline,
    })),
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudiesJsonLd) }}
      />
      <ScrollProgressBar />
      <CursorSpotlight />
      <Navbar />
      <CaseStudiesClient />
      <Footer />
    </>
  );
}
