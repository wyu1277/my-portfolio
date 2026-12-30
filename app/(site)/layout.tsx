import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import PersonData from "@/components/layout/PersonData";
import Analytics from "@/components/layout/Analytics";
import { SITE_URL, getSite } from "@/lib/site";
import "../globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Wilson Yu: Designer + front-end developer in New York", template: "%s | Wilson Yu" },
  metadataBase: new URL(SITE_URL),
  // Tells search engines the official address of each page.
  alternates: { canonical: "./" },
  description: "Wilson Yu is a designer and front-end developer in New York. Why first, design second.",
  openGraph: { type: "website", siteName: "WHYDesigns", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

/** Wraps every public page. The Keystatic editor has its own layout. */
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <html lang="en" className={bricolage.variable} suppressHydrationWarning>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Nav email={site.email} resume={site.resume} location={site.location} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <PersonData />
        <Analytics />
      </body>
    </html>
  );
}
