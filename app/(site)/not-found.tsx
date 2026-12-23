import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container">
      <section className={styles.wrap}>
        <p className={styles.code} aria-hidden="true">404</p>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.intro}>This page may have moved, or the address may have a typo.</p>
        <p className={styles.links}>
          <Link href="/work">See my work</Link>
          <Link href="/">Go to the home page</Link>
        </p>
      </section>
    </div>
  );
}
