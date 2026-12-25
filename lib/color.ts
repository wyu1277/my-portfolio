// Works out readable text colors, so only the background and accent need choosing in Keystatic.

export const WHITE = "#FFFFFF";
export const INK = "#1E1B1B";
const HEX = /^#[0-9a-f]{6}$/i;

/** Returns the color if it is a valid hex code such as #101227, otherwise undefined. */
export const asHex = (value?: string | null) => (value && HEX.test(value.trim()) ? value.trim() : undefined);

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast between two colors, from 1 to 21. Body text needs at least 4.5. */
export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** White or near-black, whichever is easier to read on this background. */
export const textOn = (background: string) =>
  contrast(background, WHITE) >= contrast(background, INK) ? WHITE : INK;
