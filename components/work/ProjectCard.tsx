import Link from "next/link";
import ImageFrame from "@/components/ui/ImageFrame";
import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

const shadowFor = { design: "red", campaigns: "ink", systems: "gray" } as const;

/** A project on the Work page. */
export default function ProjectCard({
  project,
  wide = false,
  eager = false,
}: {
  project: Project;
  wide?: boolean; // the large feature card
  eager?: boolean; // true for the first card on a page, so its image loads right away
}) {
  const href = `/work/${project.slug}`;
  return (
    <article className={wide ? styles.wide : styles.card}>
      {/* The picture is a second way to reach the same page, so only the title link is
          announced and reachable by keyboard. */}
      <Link href={href} className={styles.media} aria-hidden="true" tabIndex={-1}>
        <ImageFrame
          src={project.thumbnail}
          alt=""
          label={project.placeholder}
          ratio={wide ? "7 / 5" : "4 / 3"}
          shadow={shadowFor[project.category]}
          sizes={
            wide
              ? "(max-width: 800px) 90vw, (max-width: 1280px) 50vw, 570px"
              : "(max-width: 800px) 90vw, (max-width: 1280px) 43vw, 500px"
          }
          eager={eager}
          fit="cover"
        />
      </Link>
      <div>
        <p className={styles.byline}>{project.byline}</p>
        <h3 className={styles.title}>
          <Link href={href}>{project.title}</Link>
        </h3>
        <p className={styles.summary}>{project.summary}</p>
      </div>
    </article>
  );
}