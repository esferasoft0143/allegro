import type { NextConfig } from "next";

// Static export: every page is pre-rendered to plain HTML in /out,
// which Hostinger serves directly (Apache), so .htaccess and PHP work.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // One value per build (shared by server and client) used to cache-bust /css and /js URLs.
  env: { ASSET_VERSION: Date.now().toString(36) },
};

export default nextConfig;
