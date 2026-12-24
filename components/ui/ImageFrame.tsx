import Image from "next/image";
import type { Picture } from "@/lib/files";
import ZoomableImage from "./ZoomableImage";
import styles from "./ImageFrame.module.css";

type Props = {
  src?: Picture;
  alt?: string;
  label: string; // shown while there is no real image
  ratio?: string; // shape of the placeholder, and of the crop when fit is "cover"
  shadow?: "red" | "ink" | "gray";
  sizes: string; // how wide the image appears, so the browser downloads no more than it needs
  fit?: "natural" | "cover"; // natural = show the whole image, cover = crop to the ratio
  zoom?: boolean; // natural images open in a dialog when clicked
  eager?: boolean; // true for the main image at the top of a page, so it loads first
};

/** An image with the offset shadow. Shows a labeled box until an image is uploaded. */
export default function ImageFrame({
  src,
  alt = "",
  label,
  ratio = "4 / 3",
  shadow = "red",
  sizes,
  fit = "natural",
  zoom = true,
  eager = false,
}: Props) {
  // Images wait until they are near the screen, unless they are the first thing you see.
  const loading = eager ? ({ loading: "eager", fetchPriority: "high" } as const) : {};

  if (src && fit === "natural") {
    return (
      <div className={`${styles.frame} ${styles.natural} ${styles[shadow]}`}>
        {zoom ? (
          <ZoomableImage image={src} alt={alt} sizes={sizes} className={styles.naturalImg} {...loading} />
        ) : (
          <Image {...src} alt={alt} sizes={sizes} className={styles.naturalImg} {...loading} />
        )}
      </div>
    );
  }

  return (
    <div className={`${styles.frame} ${styles[shadow]}`} style={{ aspectRatio: ratio }}>
      {src ? (
        <Image src={src.src} alt={alt} fill sizes={sizes} className={styles.img} {...loading} />
      ) : (
        <span>{label}</span>
      )}
    </div>
  );
}
