import type { Picture } from "@/lib/files";

// The shape of one piece on the Creative page. The pieces live in content/creative.

export type Group = "email" | "video" | "hero" | "graphic";

export type CreativeItem = {
  id: string;
  group: Group;
  title: string; // shown under the tile
  meta: string; // small line under the title
  label: string; // shown in the placeholder
  ratio: string; // e.g. "3 / 4"
  image?: Picture;
  alt?: string; // describes the image, or what happens in the video
  video?: string;
  poster?: Picture;
  preview?: string; // short silent clip for the Home page
  onHome: boolean;
  captions?: string;
  note?: string; // longer text, used by the functional graphics feature
};