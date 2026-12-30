import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = (await getProjects()).filter((p) => p.published && p.hasStudy);
  const paths = ["", "/work", "/creative", "/about", "/contact", "/privacy", ...projects.map((p) => `/work/${p.slug}`)];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
