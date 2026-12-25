import { createReader } from "@keystatic/core/reader";
import config from "@/keystatic.config";
import type { CreativeItem, Group } from "@/data/creative";
import { publicFile, publicImage } from "./files";

const reader = createReader(process.cwd(), config);

const DEFAULT_INTRO =
  "I make the emails, video ads, and graphics that bring shoppers to a store. Here is a selection.";

/** Published creative pieces, in the order set in Keystatic. */
export async function getCreativeItems(): Promise<CreativeItem[]> {
  const entries = await reader.collections.creative.all();
  return entries
    .filter(({ entry }) => entry.published)
    .sort(
      (a, b) =>
        (a.entry.sortOrder ?? 999) - (b.entry.sortOrder ?? 999) ||
        a.entry.title.localeCompare(b.entry.title),
    )
    .map(({ slug, entry }) => ({
      id: slug,
      group: entry.group as Group,
      title: entry.title,
      meta: entry.meta,
      label: entry.title,
      ratio: entry.ratio,
      image: publicImage(entry.image, "images/creative", `images/creative/${slug}`),
      alt: entry.alt || undefined,
      video: publicFile(entry.video, "videos", `videos/${slug}`),
      poster: publicImage(entry.poster, "images/creative", `images/creative/${slug}`),
      preview: publicFile(entry.preview, "videos", `videos/${slug}`),
      onHome: entry.onHome,
      captions: publicFile(entry.captions, "videos", `videos/${slug}`),
      note: entry.note || undefined,
    }));
}

/** The sentence under the Creative page title. */
export async function getCreativeIntro(): Promise<string> {
  const page = await reader.singletons.creativePage.read();
  return page?.intro || DEFAULT_INTRO;
}