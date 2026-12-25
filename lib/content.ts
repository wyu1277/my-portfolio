import { createReader } from "@keystatic/core/reader";
import config from "@/keystatic.config";
import type { Category, Discipline, Project } from "@/data/projects";
import type { CaseStudy, ComparisonPair } from "@/data/case-studies";
import type { CampaignStudy } from "@/data/campaigns";
import type { Palette, Story, StorySection } from "@/data/story";
import { INK, asHex, contrast, textOn } from "./color";
import { publicImage } from "./files";

const reader = createReader(process.cwd(), config);

/** Finds an uploaded project image, wherever Keystatic saved it. */
const projectImage = (slug: string, value: string | null | undefined) =>
  publicImage(value, "images/projects", `images/projects/${slug}`);

/** The project's colors, with readable text worked out. Falls back to the site's own colors. */
function palette(slug: string, background: string, accent: string): Palette {
  const bg = asHex(background) ?? INK;
  const text = textOn(bg);
  const ac = asHex(accent) ?? text;
  if (contrast(bg, ac) < 4.5) console.warn(`${slug}: the accent color is hard to read on the project color.`);
  return { background: bg, text, accent: ac, onAccent: textOn(ac) };
}

/**
 * Every project, including unpublished ones, in sort order.
 * Pages must filter on `published` before showing anything.
 */
export async function getProjects(): Promise<Project[]> {
  const entries = await reader.collections.projects.all();
  return entries
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      byline: entry.byline,
      summary: entry.summary,
      placeholder: `Thumbnail: ${entry.title}`,
      category: entry.category as Category,
      disciplines: [...entry.disciplines] as Discipline[],
      published: entry.published,
      hasStudy: entry.briefText.trim().length > 0,
      wide: entry.wide,
      homeOrder: entry.homeOrder ?? undefined,
      sortOrder: entry.sortOrder ?? 999,
      question: entry.question,
      kind: entry.kind,
      palette: palette(slug, entry.colorBackground, entry.colorAccent),
      thumbnail: projectImage(slug, entry.thumbnail),
      thumbnailAlt: entry.thumbnailAlt || undefined,
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder || a.title.localeCompare(b.title));
}

/** Up to five published projects for the Home page, in home order. */
export async function getFeatured(): Promise<Project[]> {
  const all = await getProjects();
  return all
    .filter((p) => p.published && p.homeOrder)
    .sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0))
    .slice(0, 5);
}

/** The full-color version of a case study, or null when it is switched off in Keystatic. */
export async function getStory(slug: string): Promise<Story | null> {
  const e = await reader.collections.projects.read(slug);
  if (!e?.storyOn) return null;
  const p = palette(slug, e.colorBackground, e.colorAccent);
  const campaign = e.category === "campaigns";

  const sections = e.story.map(({ discriminant, value: v }): StorySection => {
    const background = asHex(v.background) ?? p.background;
    const text = textOn(background);
    // The accent is only used where it can be read.
    const heading = v.accentHeading && contrast(background, p.accent) >= 3 ? p.accent : text;
    const colors = { background, text, heading };

    if (discriminant === "notes") return { type: "notes", colors, notes: v.notes.map((n) => ({ ...n })) };
    if (discriminant === "cards") {
      return {
        type: "cards",
        colors,
        heading: v.heading,
        text: v.text,
        big: v.big,
        titles: v.titles,
        flush: v.flush,
        ratio: v.ratio === "natural" ? undefined : v.ratio,
        cards: v.cards.map((c) => {
          const bg = asHex(c.background);
          return {
            title: c.title,
            line: c.line || undefined,
            text: c.text,
            image: projectImage(slug, c.image),
            alt: c.alt || undefined,
            background: bg,
            color: bg && textOn(bg),
          };
        }),
      };
    }
    const shared = { colors, heading: v.heading, text: v.text, image: projectImage(slug, v.image), alt: v.alt || undefined };
    return discriminant === "split"
      ? { type: "split", ...shared, side: v.side, edge: v.edge }
      : { type: "picture", ...shared, space: v.space };
  });

  return {
    font: e.storyFont,
    image: projectImage(slug, e.storyImage) ?? projectImage(slug, e.heroImage),
    alt: e.storyAlt || e.heroAlt || undefined,
    headline: e.storyHeadline || e.title,
    intro: e.storyIntro || e.summary,
    facts: [
      { label: "Role", value: e.role },
      { label: campaign ? "Organization" : "Company", value: e.company },
      { label: "Timeline", value: e.timeline },
      { label: campaign ? "Formats" : "Tools", value: e.tools },
    ].filter((f) => f.value),
    sections,
  };
}

/** Campaigns use a simpler template than product and web projects. */
export type StudyResult =
  | { kind: "case"; study: CaseStudy }
  | { kind: "campaign"; study: CampaignStudy };

type TileEntry = { name: string; caption: string; ratio: string; image: string | null; alt: string };

/**
 * The full case study for one project, or null if it has no brief yet.
 * Empty optional sections come back as undefined, and the page skips them.
 */
export async function getStudy(slug: string): Promise<StudyResult | null> {
  const e = await reader.collections.projects.read(slug);
  if (!e || !e.briefText.trim()) return null;

  const brief = {
    paragraphs: e.briefText.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
    constraint: e.constraint || undefined,
  };

  if (e.category === "campaigns") {
    const tile = (t: TileEntry) => ({
      label: t.name || "Image",
      name: t.name,
      caption: t.caption,
      ratio: t.ratio,
      image: projectImage(slug, t.image),
      alt: t.alt || undefined,
    });
    const study: CampaignStudy = {
      role: e.role,
      organization: e.company,
      timeline: e.timeline,
      formats: e.tools,
      heroLabel: "Hero image",
      hero: projectImage(slug, e.heroImage),
      heroAlt: e.heroAlt || undefined,
      brief,
      groups: e.groups.map((g) => ({ title: g.title, columns: g.columns, tiles: g.tiles.map(tile) })),
      reflection: e.reflection,
    };
    return { kind: "campaign", study };
  }

  // Shipped vs. designed: a list of comparisons. The older single pair still works.
  const pairs: ComparisonPair[] = e.comparisons.map((c) => ({
    label: c.label,
    caption: c.caption,
    designImage: projectImage(slug, c.designImage),
    designAlt: c.designAlt || undefined,
    liveImage: projectImage(slug, c.liveImage),
    liveAlt: c.liveAlt || undefined,
  }));
  if (pairs.length === 0 && (e.designImage || e.liveImage)) {
    pairs.push({
      label: "",
      caption: "",
      designImage: projectImage(slug, e.designImage),
      liveImage: projectImage(slug, e.liveImage),
    });
  }

  const study: CaseStudy = {
    role: e.role,
    company: e.company,
    timeline: e.timeline,
    tools: e.tools,
    heroLabel: "Hero image",
    hero: projectImage(slug, e.heroImage),
    heroAlt: e.heroAlt || undefined,
    brief,
    problem:
      e.problemIntro || e.problemRows.length > 0 || e.problemText
        ? {
            title: e.problemTitle || "Background",
            intro: e.problemIntro,
            table:
              e.problemRows.length > 0
                ? {
                    headings: [e.problemHeadings.first, e.problemHeadings.second, e.problemHeadings.third],
                    rows: e.problemRows.map((r) => [r.first, r.second, r.third]),
                  }
                : undefined,
            text: e.problemText,
          }
        : undefined,
    process:
      e.options.length > 0
        ? {
            title: e.processTitle || "Process: options explored",
            intro: e.processIntro,
            options: e.options.map((o) => ({
              label: o.label,
              name: o.name || undefined,
              note: o.note,
              chosen: o.chosen,
              image: projectImage(slug, o.image),
              imageAlt: o.imageAlt || undefined,
            })),
            afterReviewLabel: e.afterReviewLabel || "What changed after review",
            afterReview: e.afterReview || undefined,
          }
        : undefined,
    decisions:
      e.decisions.length > 0
        ? e.decisions.map((d) => ({
            title: d.title,
            body: d.body,
            imageLabel: `Image: ${d.title}`,
            image: projectImage(slug, d.image),
            imageAlt: d.imageAlt || undefined,
            image2: projectImage(slug, d.image2),
            image2Alt: d.image2Alt || undefined,
          }))
        : undefined,
    galleryTitle: e.galleryTitle || "The designs",
    galleryIntro: e.galleryIntro || undefined,
    gallery:
      e.gallery.length > 0
        ? e.gallery.map((g) => ({
            title: g.title,
            caption: g.caption,
            size: g.size,
            image: projectImage(slug, g.image),
            alt: g.alt || undefined,
          }))
        : undefined,
    components:
      e.components.length > 0
        ? {
            title: e.componentsTitle || "Components",
            intro: e.componentsIntro,
            items: e.components.map((c) => ({
              label: c.label,
              caption: c.caption,
              image: projectImage(slug, c.image),
              imageAlt: c.imageAlt || undefined,
            })),
          }
        : undefined,
    shippedVsDesigned:
      pairs.length > 0 || e.shippedIntro ? { intro: e.shippedIntro, pairs } : undefined,
    check:
      e.checks.length > 0
        ? {
            title: e.checkTitle || "Checking the work",
            intro: e.checkIntro,
            table: {
              headings: ["Check", "Result", "What I found"],
              rows: e.checks.map((c) => [c.check, c.result, c.finding]),
            },
          }
        : undefined,
    outcome: { shipped: e.outcomeShipped, differently: e.outcomeDifferently },
  };
  return { kind: "case", study };
}