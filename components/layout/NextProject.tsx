import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import styles from "./NextProject.module.css";

/** The link at the end of every project page, in the next project's own colors. */
export default function NextProject({ project }: { project: Project }) {
  const { background, text, accent } = project.palette;
  return (
    <Link
      href={`/work/${project.slug}`}
      className={styles.next}
      style={{ "--bg": background, "--text": text, "--accent": accent, "--shadow": text === "#FFFFFF" ? "var(--red-500)" : "var(--ink)" } as CSSProperties}
    >
      <span>
        <span className={styles.label}>Next project{project.question ? `: ${project.title}` : ""}</span>
        <span className={styles.title}>
          {project.question ? <><span className={styles.why}>Why</span> {project.question}</> : project.title}
        </span>
      </span>
      {project.thumbnail && (
        <Image {...project.thumbnail} alt="" sizes="(max-width: 800px) 90vw, 45vw" className={styles.image} />
      )}
    </Link>
  );
}
