"use client";

import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import styles from "./FilterBar.module.css";

type Props<T extends string> = {
  label: string;
  options: { name: T; count: number }[];
  value: T;
  onChange: (name: T) => void;
};

// A row of filters that sticks to the top while you scroll the results.
export default function FilterBar<T extends string>({ label, options, value, onChange }: Props<T>) {
  const startRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  // On phones the row can slide sideways. Fade whichever edge has more to see.
  useEffect(() => {
    const strip = stripRef.current;
    const bar = barRef.current;
    if (!strip || !bar) return;
    const update = () => {
      bar.toggleAttribute("data-more-left", strip.scrollLeft > 8);
      bar.toggleAttribute("data-more-right", strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 8);
    };
    update();
    strip.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(strip);
    return () => {
      strip.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const pick = (e: MouseEvent<HTMLButtonElement>, name: T) => {
    const start = startRef.current;
    const bar = barRef.current;
    const strip = stripRef.current;
    if (start && bar) {
      // If the reader is partway down, go back to where the results begin.
      const stickyTop = parseFloat(getComputedStyle(bar).top) || 0;
      const top = start.getBoundingClientRect().top + window.scrollY - stickyTop;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "instant" });
    }
    if (strip) {
      const button = e.currentTarget;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      strip.scrollTo({
        left: button.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2,
        behavior: calm ? "instant" : "smooth",
      });
    }
    onChange(name);
  };

  return (
    <>
      <div ref={startRef} />
      <div ref={barRef} className={styles.bar} data-filter-bar>
        <div ref={stripRef} className={styles.strip} role="group" aria-label={label}>
          {options.map((o) => (
            <button
              key={o.name}
              type="button"
              className={styles.option}
              aria-pressed={value === o.name}
              onClick={(e) => pick(e, o.name)}
            >
              <span>{o.name}</span>
              <span className={styles.count}>{o.count}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
