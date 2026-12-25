import type { Palette } from "@/data/story";

/**
 * Tints the site header to match the page. The header sits outside the page, so the colors
 * are passed up as CSS variables. They are removed when this component leaves the page.
 * Every value has already been checked as a hex code in lib/color.ts.
 */
export default function PageColors({ background, text, accent }: Palette) {
  const logo = text.toUpperCase() === "#FFFFFF" ? "brightness(0) invert(1)" : "none";
  return (
    <style>{`:root{--page-bg:${background};--page-text:${text};--page-accent:${accent};--page-line:color-mix(in srgb,${text} 25%,${background});--page-logo:${logo}}`}</style>
  );
}
