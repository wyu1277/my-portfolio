import type { CSSProperties } from "react";
import { Antonio, EB_Garamond, Gilda_Display, Space_Grotesk } from "next/font/google";
import PageColors from "@/components/layout/PageColors";
import NextProject from "@/components/layout/NextProject";
import ZoomableImage from "@/components/ui/ZoomableImage";
import Highlight from "@/components/ui/Highlight";
import RichText from "@/components/ui/RichText";
import type { Project } from "@/data/projects";
import type { Picture } from "@/lib/files";
import type { SectionColors, Story as StoryType, StorySection } from "@/data/story";
import styles from "./Story.module.css";

// Headline fonts. Each one downloads only on a page that uses it.
const antonio = Antonio({ subsets: ["latin"], variable: "--font-display", display: "swap", preload: false });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap", preload: false });
const gilda = Gilda_Display({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap", preload: false });
const garamond = EB_Garamond({ subsets: ["latin"], variable: "--font-display", display: "swap", preload: false });
const fonts = {
  site: styles.site,
  condensed: `${antonio.variable} ${styles.condensed}`,
  condensedBold: `${antonio.variable} ${styles.condensed} ${styles.bold}`,
  elegant: `${gilda.variable} ${styles.elegant}`,
  classic: `${garamond.variable} ${styles.elegant} ${styles.classic}`,
  geometric: `${grotesk.variable} ${styles.geometric}`,
};

type Props = { project: Project; story: StoryType; next?: Project };

const FULL = "100vw";
const HALF = "(max-width: 800px) 100vw, 60vw";

const colors = (c: SectionColors, accent: string) =>
  ({ "--bg": c.background, "--text": c.text, "--heading": c.heading, "--accent": accent, "--focus-ring": c.text }) as CSSProperties;

function Pic({ image, alt, sizes, className, style }: { image?: Picture; alt?: string; sizes: string; className?: string; style?: CSSProperties }) {
  return image ? <ZoomableImage image={image} alt={alt ?? ""} sizes={sizes} className={className} style={style} /> : null;
}

function Words({ heading, text }: { heading: string; text: string }) {
  if (!heading && !text.trim()) return null;
  return (
    <div className={styles.words}>
      {heading && <h2 className={styles.heading}><Highlight text={heading} /></h2>}
      <RichText text={text} className={styles.text} />
    </div>
  );
}

function Section({ s, accent }: { s: StorySection; accent: string }) {
  const style = colors(s.colors, accent);

  if (s.type === "notes") {
    return (
      <section className={`${styles.section} ${styles.notes}`} style={style}>
        {s.notes.map((n) => (
          <div key={n.label}>
            <h2 className={styles.label}>{n.label}</h2>
            <RichText text={n.text} className={styles.note} />
          </div>
        ))}
      </section>
    );
  }

  if (s.type === "split") {
    // The picture gets the wider column, unless it is tall.
    const shape = s.image ? s.image.height / s.image.width : 1;
    const even = s.edge ? shape > 1.5 : shape > 1;
    const classes = [styles.section, styles.split, s.side === "left" && styles.left, !s.edge && styles.inset, even && styles.even];
    return (
      <section className={classes.filter(Boolean).join(" ")} style={style}>
        <Words heading={s.heading} text={s.text} />
        <Pic image={s.image} alt={s.alt} sizes={HALF} className={styles.fill} />
      </section>
    );
  }

  if (s.type === "picture") {
    return (
      <section className={styles.section} style={style}>
        {(s.heading || s.text) && <div className={styles.banner}><Words heading={s.heading} text={s.text} /></div>}
        <div className={s.space ? styles.space : undefined}>
          <Pic image={s.image} alt={s.alt} sizes={FULL} className={styles.fill} />
        </div>
      </section>
    );
  }

  const Title = s.heading ? "h3" : "h2"; // keeps the heading order right for screen readers
  const classes = [styles.cards, s.flush && styles.flush, s.big && styles.big, s.titles === "medium" && styles.medium];
  const sizes = `(max-width: 800px) 100vw, ${Math.ceil(100 / Math.max(1, s.cards.length))}vw`;
  return (
    <section className={styles.section} style={style}>
      {(s.heading || s.text) && <div className={styles.intro}><Words heading={s.heading} text={s.text} /></div>}
      <ul className={classes.filter(Boolean).join(" ")} style={{ "--count": s.cards.length } as CSSProperties}>
        {s.cards.map((c, i) => {
          const pic = <Pic image={c.image} alt={c.alt} sizes={sizes} className={styles.cardImage} style={{ aspectRatio: s.ratio }} />;
          const words = (
            <div className={styles.cardWords}>
              {c.title && <Title className={styles.cardTitle}>{c.title}</Title>}
              <div>
                {c.line && <p className={styles.line}>{c.line}</p>}
                <RichText text={c.text} />
              </div>
            </div>
          );
          return (
            <li
              key={i}
              className={c.background ? styles.filled : undefined}
              style={c.background ? ({ background: c.background, color: c.color } as CSSProperties) : undefined}
            >
              {s.big ? <>{words}{pic}</> : <>{pic}{words}</>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** A full-color case study. The sections, colors, and font are all set in Keystatic. */
export default function Story({ project, story, next }: Props) {
  const p = project.palette;
  return (
    <article className={fonts[story.font]}>
      <PageColors {...p} />
      <header className={styles.section} style={colors({ background: p.background, text: p.text, heading: p.accent }, p.accent)}>
        {story.image && (
          <ZoomableImage image={story.image} alt={story.alt ?? ""} sizes={FULL} loading="eager" fetchPriority="high" className={styles.fill} />
        )}
        <div className={styles.opening}>
          <p className={styles.name}>{project.title}</p>
          <h1 className={styles.headline}>{story.headline}</h1>
          <div className={styles.about}>
            <RichText text={story.intro} className={styles.lead} />
            <dl className={styles.facts}>
              {story.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>
      {story.sections.map((s, i) => <Section key={i} s={s} accent={p.accent} />)}
      {next && <NextProject project={next} />}
    </article>
  );
}
