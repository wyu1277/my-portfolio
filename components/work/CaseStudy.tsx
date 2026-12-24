import Link from "next/link";
import type { ReactNode } from "react";
import ImageFrame from "@/components/ui/ImageFrame";
import RichText from "@/components/ui/RichText";
import type { Project } from "@/data/projects";
import type { CaseStudy as Study, CaseTable } from "@/data/case-studies";
import styles from "./CaseStudy.module.css";

const categoryLabel = {
  design: "Product and web design",
  campaigns: "Campaign",
  systems: "Systems",
} as const;

// How wide each gallery size appears, so phones and laptops download the right file.
const gallerySizes = {
  full: "(max-width: 1155px) 90vw, 756px",
  half: "(max-width: 800px) 90vw, 365px",
  third: "(max-width: 800px) 90vw, 235px",
} as const;

type Props = { project: Project; study: Study; next?: Project };

// Wide tables scroll sideways on phones. The region is focusable so arrow keys can scroll it.
function Table({ table, label }: { table: CaseTable; label: string }) {
  return (
    <div className={styles.tableScroll} role="region" aria-label={`${label}: table`} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>{table.headings.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * A product or web case study. Sections are collected in order, and empty ones are
 * left out, so the numbers (01, 02, 03) always run without gaps.
 */
export default function CaseStudy({ project, study, next }: Props) {
  const sections: { title: string; note?: string; body: ReactNode }[] = [];

  sections.push({
    title: "The brief",
    body: (
      <>
        {study.brief.paragraphs.map((t, i) => (
          <p key={i} className={styles.text}>{t}</p>
        ))}
        {study.brief.constraint && (
          <div className={styles.constraint}>
            <p className={styles.constraintLabel}>Constraint</p>
            <p>{study.brief.constraint}</p>
          </div>
        )}
      </>
    ),
  });

  if (study.problem) {
    const b = study.problem;
    sections.push({
      title: b.title,
      body: (
        <>
          <RichText text={b.intro} className={styles.text} />
          {b.table && <Table table={b.table} label={b.title} />}
          <RichText text={b.text} className={styles.text} />
        </>
      ),
    });
  }

  if (study.process) {
    const p = study.process;
    sections.push({
      title: p.title,
      body: (
        <>
          <p className={styles.text}>{p.intro}</p>
          <ul className={styles.options}>
            {p.options.map((o) => (
              <li key={o.label}>
                <ImageFrame
                  src={o.image}
                  alt={o.imageAlt ?? ""}
                  label={`Option ${o.label}`}
                  ratio="4 / 3"
                  shadow={o.chosen ? "ink" : "gray"}
                  sizes="(max-width: 800px) 90vw, 235px"
                />
                <p className={styles.optName}>
                  {o.name ? `${o.label}. ${o.name}` : `Option ${o.label}`}
                  {o.chosen && <span className={styles.chosen}>Chosen</span>}
                </p>
                <p className={styles.optNote}>{o.note}</p>
              </li>
            ))}
          </ul>
          {p.afterReview && (
            <p className={styles.text}>
              <strong>{p.afterReviewLabel}:</strong> {p.afterReview}
            </p>
          )}
        </>
      ),
    });
  }

  if (study.decisions) {
    sections.push({
      title: "Key decisions",
      body: (
        <>
          {study.decisions.map((d, i) => (
            <article key={d.title} className={i % 2 === 1 ? `${styles.decision} ${styles.flip}` : styles.decision}>
              <div className={styles.decisionMedia}>
                <ImageFrame src={d.image} alt={d.imageAlt ?? ""} label={d.imageLabel} ratio="4 / 3" sizes="(max-width: 800px) 90vw, 390px" />
                {d.image2 && (
                  <ImageFrame src={d.image2} alt={d.image2Alt ?? ""} label={d.imageLabel} shadow="gray" sizes="(max-width: 800px) 90vw, 390px" />
                )}
              </div>
              <div>
                <p className={styles.eyebrow}>Decision {i + 1}</p>
                <h3 className={styles.decisionTitle}>{d.title}</h3>
                <RichText text={d.body} className={styles.text} />
              </div>
            </article>
          ))}
        </>
      ),
    });
  }
  if (study.gallery) {
    sections.push({
      title: study.galleryTitle,
      note: study.galleryTitle === "The designs" ? "A selection of pages" : undefined,
      body: (
        <>
          {study.galleryIntro && <p className={styles.text}>{study.galleryIntro}</p>}
          <ul className={styles.gallery}>
            {study.gallery.map((g, i) => (
              <li key={i} className={g.size === "full" ? styles.galleryWide : g.size === "third" ? styles.galleryThird : undefined}>
                <ImageFrame
                  src={g.image}
                  alt={g.alt ?? ""}
                  label={g.title || "Page"}
                  ratio="4 / 3"
                  sizes={gallerySizes[g.size]}
                />
                {g.title && <p className={styles.optName}>{g.title}</p>}
                {g.caption && <p className={styles.optNote}>{g.caption}</p>}
              </li>
            ))}
          </ul>
        </>
      ),
    });
  }
  if (study.components) {
    sections.push({
      title: study.components.title,
      body: (
        <>
          <p className={styles.text}>{study.components.intro}</p>
          <ul className={study.components.items.length === 3 ? `${styles.tiles} ${styles.tilesThree}` : styles.tiles}>
            {study.components.items.map((c) => (
              <li key={c.label}>
                <ImageFrame src={c.image} alt={c.imageAlt ?? ""} label={c.label} ratio="3 / 2" sizes="(max-width: 800px) 90vw, 365px" />
                {study.components?.items.length === 3 && <p className={styles.optName}>{c.label}</p>}
                <p className={styles.optNote}>{c.caption}</p>
              </li>
            ))}
          </ul>
        </>
      ),
    });
  }

  if (study.shippedVsDesigned) {
    const s = study.shippedVsDesigned;
    sections.push({
      title: "Shipped vs. designed",
      body: (
        <>
          {s.intro && <p className={styles.text}>{s.intro}</p>}
          {s.pairs.map((p, i) => (
            <div key={i} className={styles.compare}>
              {p.label && <h3 className={styles.compareTitle}>{p.label}</h3>}
              <div className={styles.pair}>
                <figure>
                  <ImageFrame src={p.designImage} alt={p.designAlt ?? ""} label="My design file" ratio="4 / 3" shadow="gray" sizes="(max-width: 800px) 90vw, 360px" />
                  <figcaption className={styles.optName}>My design file</figcaption>
                </figure>
                <figure>
                  <ImageFrame src={p.liveImage} alt={p.liveAlt ?? ""} label="Live site today" ratio="4 / 3" sizes="(max-width: 800px) 90vw, 360px" />
                  <figcaption className={styles.optName}>Live site today</figcaption>
                </figure>
              </div>
              {p.caption && <p className={styles.text}>{p.caption}</p>}
            </div>
          ))}
        </>
      ),
    });
  }

  if (study.check) {
    const c = study.check;
    sections.push({
      title: c.title,
      body: (
        <>
          <RichText text={c.intro} className={styles.text} />
          <Table table={c.table} label={c.title} />
        </>
      ),
    });
  }

  sections.push({
    title: "Outcome and reflection",
    body: (
      <div className={styles.outcome}>
        <div>
          <h3 className={styles.outcomeHead}>What shipped</h3>
          <RichText text={study.outcome.shipped} className={styles.text} />
        </div>
        <div>
          <h3 className={styles.outcomeHead}>What I would do differently</h3>
          <RichText text={study.outcome.differently} className={styles.text} />
        </div>
      </div>
    ),
  });

  return (
    <>
      <div className="container">
        <header className={styles.header}>
          <Link href="/work" className={styles.back}>
            <span aria-hidden="true">&larr;</span> All work
          </Link>
          <p className={styles.category}>{categoryLabel[project.category]}</p>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.summary}>{project.summary}</p>
          <dl className={styles.meta}>
            <div><dt>Role</dt><dd>{study.role}</dd></div>
            <div><dt>Company</dt><dd>{study.company}</dd></div>
            <div><dt>Timeline</dt><dd>{study.timeline}</dd></div>
            <div><dt>Tools</dt><dd>{study.tools}</dd></div>
          </dl>
        </header>

        <ImageFrame src={study.hero} alt={study.heroAlt ?? ""} label={study.heroLabel} ratio="16 / 8" sizes="(max-width: 1155px) 90vw, 1040px" eager />

        <div className={styles.sections}>
          {sections.map((s, i) => (
            <section key={s.title} className={styles.section} aria-labelledby={`section-${i}`}>
              <div>
                <p className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
                <h2 id={`section-${i}`} className={styles.sectionTitle}>{s.title}</h2>
                {s.note && <p className={styles.note}>{s.note}</p>}
              </div>
              <div>{s.body}</div>
            </section>
          ))}
        </div>
      </div>

      {next && (
        <Link href={`/work/${next.slug}`} className={styles.next}>
          <span className={styles.nextInner}>
            <span>
              <span className={styles.nextLabel}>Next project</span>
              <span className={styles.nextTitle}>{next.title}</span>
            </span>
            <span className={styles.nextArrow} aria-hidden="true">&rarr;</span>
          </span>
        </Link>
      )}
    </>
  );
}