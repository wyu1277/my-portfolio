"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CreativeItem } from "@/data/creative";
import styles from "./Reel.module.css";

// Follows the "reduce motion" setting on the visitor's device.
const motion = "(prefers-reduced-motion: reduce)";
const prefersCalm = () => window.matchMedia(motion).matches;
const watchMotion = (update: () => void) => {
  const query = window.matchMedia(motion);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
};

/**
 * A row of emails and silent video previews on the Home page. The videos download and play only
 * while the row is on screen, never play by themselves with reduced motion on, and can be paused.
 */
export default function Reel({ heading, items }: { heading: string; items: CreativeItem[] }) {
  const rowRef = useRef<HTMLUListElement>(null);
  const calm = useSyncExternalStore(watchMotion, prefersCalm, () => false);
  const [choice, setChoice] = useState<boolean | null>(null); // null until the button is used
  const paused = choice ?? calm;
  const hasVideo = items.some((i) => i.preview);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const videos = [...row.querySelectorAll("video")];
    const stop = () => videos.forEach((v) => v.pause());
    if (paused) return stop();
    const observer = new IntersectionObserver(([entry]) =>
      // play() is refused in some power-saving modes. The still picture stays, which is fine.
      entry.isIntersecting ? videos.forEach((v) => void v.play().catch(() => {})) : stop(),
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, [paused]);

  return (
    <section className={styles.band} aria-labelledby="reel-heading">
      <div className={styles.head}>
        <h2 id="reel-heading">{heading}</h2>
        <div className={styles.actions}>
          {hasVideo && (
            <button type="button" className={styles.button} onClick={() => setChoice(!paused)}>
              {paused ? "Play videos" : "Pause videos"}
            </button>
          )}
          <Link href="/creative" className={styles.button}>See all creative</Link>
        </div>
      </div>

      <ul ref={rowRef} className={styles.row} tabIndex={0} aria-label="Emails and video ads">
        {items.map((item) => {
          const picture = item.preview ? item.poster : item.image;
          if (!picture) return null;
          const ratio = picture.width / picture.height;
          return (
            <li key={item.id} style={{ flexGrow: ratio, aspectRatio: ratio }}>
              {item.preview ? (
                <video
                  src={item.preview}
                  poster={picture.src}
                  width={picture.width}
                  height={picture.height}
                  aria-label={`Video ad: ${item.title}`}
                  muted
                  loop
                  playsInline
                  preload="none"
                />
              ) : (
                <Image {...picture} alt={item.alt || item.title} sizes="(max-width: 800px) 200px, 15vw" />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
