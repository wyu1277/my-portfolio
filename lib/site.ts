import { createReader } from "@keystatic/core/reader";
import config from "@/keystatic.config";
import { publicFile } from "./files";

// The live address. Used for shared links and the sitemap.
export const SITE_URL = "https://www.whydesigns.co";

const reader = createReader(process.cwd(), config);

// Used until you fill in Site settings. Change them in Keystatic, not here.
const DEFAULTS = {
  name: "Wilson Yu",
  email: "why@whydesigns.co",
  location: "New York",
  signoff: "Why not say hello?",
  availability: "Open to design and front-end roles in New York or remote.",
  privacy: "This site uses Google Analytics, which sets cookies, to count visits.",
};

/** Name, email, LinkedIn, location, and resume, used across the whole site. */
export async function getSite() {
  const s = await reader.singletons.siteSettings.read();
  return {
    name: s?.name || DEFAULTS.name,
    email: s?.email || DEFAULTS.email,
    linkedin: s?.linkedin || "",
    location: s?.location || DEFAULTS.location,
    signoff: s?.signoff || DEFAULTS.signoff,
    availability: s?.availability || DEFAULTS.availability,
    privacy: s?.privacy || DEFAULTS.privacy,
    resume: publicFile(s?.resume, "files"),
  };
}