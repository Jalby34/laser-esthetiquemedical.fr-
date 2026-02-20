import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — pre-renders every page to HTML at build time.
  // Google crawls and indexes static HTML much faster than JS-rendered pages.
  output: "export",

  // Consistent canonical URLs — prevents duplicate-content penalties
  // (e.g. /services and /services/ pointing to the same page).
  trailingSlash: true,

  images: {
    // Required when output:"export". Host images on a CDN or serve them
    // from the /public folder and optimise them manually (WebP, correct sizes).
    unoptimized: true,
  },
};

export default nextConfig;
