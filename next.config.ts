import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Open images in a browser tab instead of downloading them.
    contentDispositionType: "inline",
  },
  async redirects() {
    // Addresses from the previous site, so old links and bookmarks keep working.
    const moved = [
      ["/about-me", "/about"],
      ["/le-waf", "/work/le-waf"],
      ["/itfc", "/work/its-time-for-chelsea"],
      ["/shop-the-village", "/work/shop-the-village"],
      ["/dancing-deer", "/work"],
      ["/plastec-ventilation", "/work"],
      ["/images/Wilson%20Yu%20Resume.pdf", "/files/resume.pdf"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));

    // The editor only exists on your own computer.
    return process.env.NODE_ENV === "production"
      ? [...moved, { source: "/keystatic/:path*", destination: "/", permanent: false }]
      : moved;
  },
};

export default nextConfig;