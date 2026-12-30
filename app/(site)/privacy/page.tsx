import type { Metadata } from "next";
import RichText from "@/components/ui/RichText";
import { getSite } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this site measures about visits, and how to opt out.",
};

/** The words come from Site settings in Keystatic. */
export default async function PrivacyPage() {
  const site = await getSite();
  return (
    <div className="container">
      <section className={styles.wrap}>
        <h1 className={styles.title}>Privacy</h1>
        <RichText text={site.privacy} />
        <p>Questions? Email me at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </div>
  );
}
