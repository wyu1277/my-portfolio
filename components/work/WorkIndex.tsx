"use client";

import { useState } from "react";
import FilterBar from "@/components/ui/FilterBar";
import ProjectCard from "./ProjectCard";
import type { Category, Discipline, Project } from "@/data/projects";
import styles from "./WorkIndex.module.css";

// A filter with no matching projects is hidden.
const allFilters = ["All", "Design", "Development", "Systems", "Campaigns"] as const;
type Filter = (typeof allFilters)[number];

const sections: { category: Category; title: string; sub: string }[] = [
  { category: "design", title: "Product and web design", sub: "Interfaces designed and, where it applies, built." },
  { category: "campaigns", title: "Campaigns", sub: "Designed for kiosks, store shelves, screens, and social, and seen in public." },
  { category: "systems", title: "Systems", sub: "The work that keeps a store usable and trusted." },
];

/** The Work page: filter bar, then projects grouped by category. */
export default function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const published = projects.filter((p) => p.published);
  const matching = (f: Filter) =>
    f === "All" ? published : published.filter((p) => p.disciplines.includes(f as Discipline));
  const options = allFilters
    .map((name) => ({ name, count: matching(name).length }))
    .filter((o) => o.name === "All" || o.count > 0);

  const visible = matching(filter);

  // The first card is on screen when the page opens, so its image should not wait.
  const first = visible.find((p) => p.wide) ?? visible[0];

  const renderSection = (s: (typeof sections)[number]) => {
    const items = visible.filter((p) => p.category === s.category);
    if (items.length === 0) return null;
    return (
      <section key={s.category} className={styles.section} aria-labelledby={`${s.category}-heading`}>
        <h2 id={`${s.category}-heading`}>{s.title}</h2>
        <p className={styles.sub}>{s.sub}</p>
        {items.filter((p) => p.wide).map((p) => (
          <ProjectCard key={p.slug} project={p} wide eager={p === first} />
        ))}
        <div className={styles.grid}>
          {items.filter((p) => !p.wide).map((p) => (
            <ProjectCard key={p.slug} project={p} eager={p === first} />
          ))}
        </div>
      </section>
    );
  };

  return (
    <>
      <FilterBar label="Filter projects" options={options} value={filter} onChange={setFilter} />
      <p className={styles.srOnly} aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      {sections.map(renderSection)}

      {visible.length === 0 && (
        <p className={styles.empty}>No projects match this filter yet.</p>
      )}
    </>
  );
}