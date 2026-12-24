import type { Picture } from "@/lib/files";

// The shape of a campaign page. The words and images live in content/projects.

export type CampaignTile = {
  label: string; // shown in the placeholder
  name: string;
  caption: string;
  ratio: string; // e.g. "3 / 4"
  image?: Picture;
  alt?: string;
};

export type CampaignGroup = {
  title: string;
  columns: string; // CSS grid columns, e.g. "1fr 1fr 2fr"
  tiles: CampaignTile[];
};

export type CampaignStudy = {
  role: string;
  organization: string;
  timeline: string;
  formats: string;
  heroLabel: string;
  hero?: Picture;
  heroAlt?: string;
  brief: { paragraphs: string[]; constraint?: string };
  groups: CampaignGroup[];
  reflection: string;
};
