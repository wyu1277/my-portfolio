import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/lib/site";
import styles from "./Footer.module.css";

const pages = [
  { href: "/work", label: "Work" },
  { href: "/creative", label: "Creative" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** The red sign-off at the bottom of every page. The words come from Site settings in Keystatic. */
export default async function Footer() {
  const site = await getSite();
  const words = site.signoff.trim().split(/\s+/);
  const last = words.pop();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div>
          <h2 className={styles.signoff}>
            {words.join(" ")}{" "}
            <span className={styles.last}>
              {last}
              <svg viewBox="0 0 500 40" preserveAspectRatio="none" aria-hidden="true">
                <path d="M6 24C90 8 180 6 262 15C340 23 420 22 494 9M60 36C170 24 300 25 420 32" />
              </svg>
            </span>
          </h2>
          {site.email && <a href={`mailto:${site.email}`} className={styles.email}>{site.email}</a>}
        </div>
        <Image src="/wylogo-transparent.png" alt="" width={848} height={750} sizes="(max-width: 800px) 200px, 340px" className={styles.mark} />
      </div>

      <div className={styles.bottom}>
        <p className={styles.available}>{site.availability}</p>
        <ul className={styles.links}>
          {pages.map((p) => <li key={p.href}><Link href={p.href}>{p.label}</Link></li>)}
        </ul>
        <ul className={styles.links}>
          {site.linkedin && <li><a href={site.linkedin}>LinkedIn</a></li>}
          {site.resume && <li><a href={site.resume}>Resume (PDF)</a></li>}
        </ul>
      </div>
      <div className={styles.note}>
        <p>{site.name}{site.location ? `, ${site.location}` : ""}</p>
        <Link href="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}
