import Script from "next/script";

const ID = "G-KW81RB0B5X";

/**
 * Google Analytics. Runs only on the live site, so previews and local work
 * are not counted. Google tracks page views, resume downloads, and LinkedIn
 * clicks by itself. "email_click" is added here because it skips email links.
 */
export default function Analytics() {
  if (process.env.VERCEL_ENV !== "production") return null;
  return (
    <>
      <Script id="analytics">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${ID}');
        document.addEventListener('click', function (e) {
          if (e.target.closest && e.target.closest('a[href^="mailto:"]')) gtag('event', 'email_click');
        });
      `}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} />
    </>
  );
}
