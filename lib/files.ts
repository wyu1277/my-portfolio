import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

/** An image with its real pixel size, so the browser can save space before it loads. */
export type Picture = { src: string; width: number; height: number };

const PUBLIC = path.join(process.cwd(), "public");

/**
 * Turns whatever Keystatic saved into an address the site can use.
 *
 * Keystatic may hand back a full path, "slug/file.jpg", or just "file.jpg". This looks
 * for the real file in /public, then in each folder given, and returns the first match.
 * Returns undefined when nothing was uploaded, or when the file is missing.
 */
export function publicFile(value: string | null | undefined, ...folders: string[]): string | undefined {
  if (!value) return undefined;
  if (value.startsWith("http")) return value;
  const clean = value.replace(/^\/+/, "");
  const found = [clean, ...folders.map((f) => `${f}/${clean}`)].find((c) => fs.existsSync(path.join(PUBLIC, c)));
  if (!found) {
    console.warn(`Missing file in /public: ${value}`);
    return undefined;
  }
  return `/${found}`;
}

/** Same as publicFile, for images: also reads the width and height from the file. */
export function publicImage(value: string | null | undefined, ...folders: string[]): Picture | undefined {
  const src = publicFile(value, ...folders);
  if (!src || src.startsWith("http")) return undefined; // images must be uploaded, not linked
  const { width, height, orientation = 1 } = imageSize(fs.readFileSync(path.join(PUBLIC, src)));
  // Photos taken sideways (orientation 5 to 8) are shown rotated, so swap the sides.
  return orientation >= 5 ? { src, width: height, height: width } : { src, width, height };
}
