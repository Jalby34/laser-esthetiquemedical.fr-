import type { MetadataRoute } from "next";

// Required for static export mode
export const dynamic = "force-static";

const SITE_URL = "https://www.laser-esthetiquemedical.fr";

// ---------------------------------------------------------------------------
// robots.txt — instructs crawlers what to index.
// Served at /robots.txt automatically by Next.js.
// ---------------------------------------------------------------------------
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Disallow Next.js internals from being indexed
      disallow: ["/_next/", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
