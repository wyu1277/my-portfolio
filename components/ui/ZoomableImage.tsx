"use client";

import { useRef } from "react";
import Image from "next/image";
import type { Picture } from "@/lib/files";
import styles from "./ZoomableImage.module.css";

type Props = {
  image: Picture;
  alt: string;
  sizes: string;
  className?: string;
  loading?: "eager";
  fetchPriority?: "high";
};

/** An image that opens full screen when clicked. Closes with the button, Escape, or a click. */
export default function ZoomableImage({ image, alt, sizes, className, ...loading }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Full-page screenshots are shown at reading width and scroll.
  const tall = image.height > image.width * 2;

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        aria-label={alt ? `Enlarge image: ${alt}` : "Enlarge image"}
        onClick={() => dialogRef.current?.showModal()}
      >
        <Image {...image} alt={alt} sizes={sizes} className={className} {...loading} />
      </button>

      <dialog
        ref={dialogRef}
        className={tall ? `${styles.dialog} ${styles.tall}` : styles.dialog}
        aria-label={alt || "Enlarged image"}
        onClick={(e) => {
          if (e.target === dialogRef.current || (e.target as HTMLElement).dataset.close) {
            dialogRef.current?.close();
          }
        }}
      >
        <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()}>
          Close
        </button>
        {/* Plain img on purpose: shows the original file at full detail. It is lazy, so
            nothing downloads until the dialog opens. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt={alt} className={styles.big} loading="lazy" data-close="" />
      </dialog>
    </>
  );
}
