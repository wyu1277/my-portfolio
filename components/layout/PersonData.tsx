import { SITE_URL, getSite } from "@/lib/site";

/** Details for search engines only. They tie the name, this site, and LinkedIn together. */
export default async function PersonData() {
  const site = await getSite();
  const person = `${SITE_URL}/#person`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": person,
        name: site.name,
        jobTitle: "Designer and front-end developer",
        url: SITE_URL,
        ...(site.linkedin && { sameAs: [site.linkedin] }),
        ...(site.location && { address: { "@type": "PostalAddress", addressLocality: site.location } }),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: site.name,
        alternateName: "WHYDesigns",
        url: SITE_URL,
        publisher: { "@id": person },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
