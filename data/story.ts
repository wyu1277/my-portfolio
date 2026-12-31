import type { Picture } from "@/lib/files";

// The shape of a full-color case study. The words and images live in content/projects.

/** A project's own colors. Text colors are worked out in lib/color.ts. */
export type Palette = {
  background: string;
  text: string;
  accent: string; // buttons, the word "Why", key headings
  onAccent: string; // text on an accent-colored button
};

export type SectionColors = { background: string; text: string; heading: string };

export type StoryCard = {
  title: string;
  line?: string; // one bold line under the title
  text: string;
  image?: Picture;
  alt?: string;
  background?: string;
  color?: string;
};

export type StorySection = { colors: SectionColors } & (
  | {
      type: "picture";
      heading: string;
      text: string;
      image?: Picture;
      alt?: string;
      space: boolean; // true = room around the picture
    }
  | {
      type: "split";
      heading: string;
      text: string;
      image?: Picture;
      alt?: string;
      side: "left" | "right";
      edge: boolean; // true = the picture touches the edge of the screen
    }
  | {
      type: "cards";
      heading: string;
      text: string;
      cards: StoryCard[];
      flush: boolean; // true = no gaps, edge to edge
      big: boolean; // true = large titles above the pictures
      titles: "large" | "medium"; // size of those large titles
      ratio?: string; // crop for the pictures, or undefined to show them whole
    }
  | { type: "notes"; notes: { label: string; text: string }[] }
);

export type StoryFont = "site" | "condensed" | "condensedBold" | "elegant" | "classic" | "geometric";

export type Story = {
  font: StoryFont;
  image?: Picture;
  alt?: string;
  headline: string;
  intro: string;
  facts: { label: string; value: string }[];
  sections: StorySection[];
};
