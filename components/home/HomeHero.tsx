"use client";

import { useState, type CSSProperties, type FocusEvent, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import PageColors from "@/components/layout/PageColors";
import Reveal from "@/components/ui/Reveal";
import type { Project } from "@/data/projects";
import type { Palette } from "@/data/story";
import type { getHome } from "@/lib/home";
import styles from "./HomeHero.module.css";

type Props = { hero: Awaited<ReturnType<typeof getHome>>; projects: Project[] };

const number = (i: number) => String(i + 1).padStart(2, "0");
const colors = (p: Palette) =>
  ({
    "--bg": p.background,
    "--text": p.text,
    "--accent": p.accent,
    "--on-accent": p.onAccent,
    "--focus-ring": p.text,
    // The red shadow is part of the brand, except on light colors, where black is clearer.
    "--shadow": p.text === "#FFFFFF" ? "var(--red-500)" : "var(--ink)",
  }) as CSSProperties;

/**
 * The top of the Home page. It opens as Wilson: "Why first. Design second."
 * Wide screens: pointing at a project (or tabbing to it) turns the whole section into that project.
 * Phones: each project is a full-width panel in its own colors, so scrolling does the same job.
 */
export default function HomeHero({ hero, projects }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const project = active === null ? null : projects[active];

  // Touch screens skip the preview: a tap goes straight to the project.
  const onPointer = (e: PointerEvent, i: number) => e.pointerType === "mouse" && setActive(i);
  const onFocus = (e: FocusEvent, i: number) => e.target.matches(":focus-visible") && setActive(i);

  const rest = hero.headline.startsWith(hero.highlight) ? hero.headline.slice(hero.highlight.length).trim() : hero.headline;
  const why = hero.headline.startsWith(hero.highlight) ? hero.highlight : "";

  return (
    <div
      className={styles.hero}
      style={project ? colors(project.palette) : undefined}
      onPointerLeave={() => setActive(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setActive(null)}
    >
      {project && <PageColors {...project.palette} />}

      <section className={styles.top} aria-labelledby="hero-heading">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            {project && active !== null ? `Project ${number(active)}: ${project.title}` : hero.eyebrow}
          </p>
          <h1 id="hero-heading" className={styles.headline}>
            {(project || why) && <span className={styles.why}>{why || "Why"}</span>} {project ? project.question : rest}
          </h1>
          <p className={styles.sub}>{project ? project.summary : hero.subline}</p>
          <div className={styles.actions}>
            {project ? (
              <Link href={`/work/${project.slug}`} className={styles.primary}>View case study</Link>
            ) : (
              <Link href="/work" className={styles.primary}>{hero.primaryLabel}</Link>
            )}
            <Link href="/contact" className={styles.secondary}>{hero.secondaryLabel}</Link>
          </div>
        </div>

        <div className={styles.tile}>
          <Image
            src="/wylogo-transparent.png"
            alt="WHYDesigns logo: a handwritten w and y joined by a pencil"
            width={848}
            height={750}
            sizes="(max-width: 800px) 230px, 390px"
            loading="eager"
            fetchPriority="high"
            className={styles.logo}
          />
          {/* All the pictures are ready before you point at them, so the change is instant.
              They are hidden on phones, where the browser never downloads them. */}
          {projects.map((p, i) =>
            p.thumbnail ? (
              <Image
                key={p.slug}
                {...p.thumbnail}
                alt=""
                sizes="45vw"
                className={styles.preview}
                style={{ opacity: i === active ? 1 : 0 }}
              />
            ) : null,
          )}
        </div>
      </section>

      <section className={styles.projects} aria-labelledby="projects-heading">
        <div className={styles.bar}>
          <h2 id="projects-heading">{hero.projectsHeading}</h2>
          <Link href="/work">All work</Link>
        </div>

        <ul className={styles.cards}>
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className={i === active ? `${styles.card} ${styles.on}` : styles.card}
                onPointerEnter={(e) => onPointer(e, i)}
                onFocus={(e) => onFocus(e, i)}
              >
                {p.thumbnail && <Image {...p.thumbnail} alt="" sizes="(max-width: 1000px) 33vw, 20vw" className={styles.thumb} />}
                <span className={styles.meta}>
                  <span className={styles.number} aria-hidden="true">{number(i)}</span>
                  <span>
                    <strong>{p.title}</strong>
                    <span className={styles.kind}>{p.kind}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <ul className={styles.panels}>
          {projects.map((p, i) => (
            <li key={p.slug} style={colors(p.palette)}>
              <Link href={`/work/${p.slug}`} className={styles.panel}>
                {/* Only the contents ease in. The color stays put, so no white gaps show. */}
                <Reveal>
                  <span className={styles.eyebrow}>Project {number(i)}: {p.title}</span>
                  <h3 className={styles.question}>
                    {p.question ? <><span className={styles.why}>Why</span> {p.question}</> : p.title}
                  </h3>
                  {p.thumbnail && <Image {...p.thumbnail} alt="" sizes="90vw" className={styles.panelImage} />}
                  <span className={styles.panelFoot}>
                    <span>{p.kind}</span>
                    <span className={styles.primary}>View case study</span>
                  </span>
                </Reveal>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
