import type { Picture } from "@/lib/files";

// The shape of a case study page. The words and images live in content/projects.
// A "?" means the section is optional and is skipped when empty.

export type CaseOption = { label: string; name?: string; note: string; chosen?: boolean; image?: Picture; imageAlt?: string };
export type CaseDecision = { title: string; body: string; imageLabel: string; image?: Picture; imageAlt?: string; image2?: Picture; image2Alt?: string };
export type CaseItem = { label: string; caption: string; image?: Picture; imageAlt?: string };
export type CaseTable = { headings: string[]; rows: string[][] };
export type GalleryItem = { title: string; caption: string; size: "third" | "half" | "full"; image?: Picture; alt?: string };
export type ComparisonPair = {
  label: string;
  caption: string;
  designImage?: Picture;
  designAlt?: string;
  liveImage?: Picture;
  liveAlt?: string;
};

export type CaseStudy = {
  role: string;
  company: string;
  timeline: string;
  tools: string;
  heroLabel: string;
  hero?: Picture;
  heroAlt?: string;
  brief: { paragraphs: string[]; constraint?: string };
  problem?: { title: string; intro: string; table?: CaseTable; text: string };
  process?: { title: string; intro: string; options: CaseOption[]; afterReviewLabel: string; afterReview?: string };
  decisions?: CaseDecision[];
  galleryTitle: string;
  galleryIntro?: string;
  gallery?: GalleryItem[];
  components?: { title: string; intro: string; items: CaseItem[] };
  shippedVsDesigned?: { intro: string; pairs: ComparisonPair[] };
  check?: { title: string; intro: string; table: CaseTable };
  outcome: { shipped: string; differently: string };
};