"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import ImageFrame from "@/components/ui/ImageFrame";
import FilterBar from "@/components/ui/FilterBar";
import VideoGrid from "./VideoGrid";
import ProjectCard from "@/components/work/ProjectCard";
import type { CreativeItem, Group } from "@/data/creative";
import type { Project } from "@/data/projects";
import styles from "./CreativeGallery.module.css";

const filters = ["All", "Email", "Video", "Web graphics", "Campaigns"] as const;
type Filter = (typeof filters)[number];

// Which filter each type of piece belongs to.
const filterFor: Record<Group | "campaigns", Filter> = {
  email: "Email",
  video: "Video",
  hero: "Web graphics",
  graphic: "Web graphics",
  campaigns: "Campaigns",
};

// The order of the page. "cols" is the number of columns on wide screens.
const sections = [
  { key: "email", title: "Email", note: "Built as templates", cols: 4, shadow: "ink" },
  { key: "video", title: "Video ads", note: "Under 20 seconds", cols: 4, shadow: "red" },
  { key: "hero", title: "Site heroes", note: "", cols: 2, shadow: "red" },
  { key: "graphic", title: "Functional graphics", note: "", cols: 1, shadow: "gray" },
  { key: "campaigns", title: "Campaigns", note: "", cols: 2, shadow: "ink" },
] as const;

// One piece: a video with controls, or an image that enlarges when clicked.
function Media({ item, shadow, sizes }: { item: CreativeItem; shadow: "red" | "ink" | "gray"; sizes: string }) {
  if (item.video) {
    return (
      <video
        className={styles.video}
        style={{ aspectRatio: item.ratio }}
        controls
        preload="metadata"
        poster={item.poster?.src}
        aria-label={item.title}
      >
        <source src={item.video} />
        {item.captions && (
          <track kind="captions" src={item.captions} srcLang="en" label="English" default />
        )}
      </video>
    );
  }
  return (
    <ImageFrame
      src={item.image}
      alt={item.alt ?? ""}
      label={item.label}
      ratio={item.ratio}
      shadow={shadow}
      sizes={sizes}
    />
  );
}

/** The Creative page: filter bar, then pieces grouped by type. */
export default function CreativeGallery({
  items: allItems,
  campaigns,
}: {
  items: CreativeItem[];
  campaigns: Project[];
}) {
  const [filter, setFilter] = useState<Filter>("All");

  const inFilter = (key: Group | "campaigns", f: Filter) => f === "All" || filterFor[key] === f;
  const options = filters
    .map((name) => ({
      name,
      count:
        allItems.filter((i) => inFilter(i.group, name)).length +
        (inFilter("campaigns", name) ? campaigns.length : 0),
    }))
    .filter((o) => o.name === "All" || o.count > 0);

  const visible = sections
    .filter((s) => inFilter(s.key, filter))
    .map((s) => ({
      ...s,
      items: s.key === "campaigns" ? [] : allItems.filter((i) => i.group === s.key),
    }))
    .filter((s) => (s.key === "campaigns" ? campaigns.length > 0 : s.items.length > 0));

  return (
    <>
      <FilterBar label="Filter creative work" options={options} value={filter} onChange={setFilter} />
      <p className={styles.srOnly} aria-live="polite">
        {visible.length} {visible.length === 1 ? "section" : "sections"} shown
      </p>

      {visible.map((s, i) => (
        <section key={s.key} className={styles.section} aria-labelledby={`creative-${s.key}`}>
          <div>
            <p className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
            <h2 id={`creative-${s.key}`} className={styles.sectionTitle}>{s.title}</h2>
            {s.note && <p className={styles.note}>{s.note}</p>}
          </div>

          <div>
            {s.key === "campaigns" ? (
              <div className={styles.projects}>
                {campaigns.map((p) => (
                  <ProjectCard key={p.slug} project={p} />
                ))}
              </div>
            ) : s.key === "video" ? (
              <VideoGrid items={s.items} />
            ) : s.key === "graphic" ? (
              s.items.map((item) => (
                <article key={item.id} className={styles.feature}>
                  <Media item={item} shadow={s.shadow} sizes="(max-width: 800px) 90vw, 440px" />
                  <div>
                    <h3 className={styles.featureTitle}>{item.title}</h3>
                    {item.note && <p className={styles.text}>{item.note}</p>}
                  </div>
                </article>
              ))
            ) : (
              <ul className={styles.grid} style={{ "--cols": s.cols } as CSSProperties}>
                {s.items.map((item) => (
                  <li key={item.id}>
                    <Media
                      item={item}
                      shadow={s.shadow}
                      sizes={`(max-width: 800px) 45vw, ${s.cols === 4 ? 170 : 365}px`}
                    />
                    <p className={styles.name}>{item.title}</p>
                    <p className={styles.meta}>{item.meta}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      {visible.length === 0 && <p className={styles.empty}>Nothing here yet.</p>}
    </>
  );
}