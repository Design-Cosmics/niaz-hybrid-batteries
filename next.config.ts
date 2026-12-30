import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true, // the live WordPress site uses trailing slashes; keep every indexed URL identical
  poweredByHeader: false,
  async redirects() {
    const to = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      to("/home", "/"),
      to("/home-2", "/"),
      to("/sample-page", "/"),
      to("/hybridbatteryabssolutions", "/services/"),
      to("/category/:slug*", "/battery-guide/"),
      to("/sitemap_index.xml", "/sitemap.xml"),
      to("/page-sitemap.xml", "/sitemap.xml"),
      to("/post-sitemap.xml", "/sitemap.xml"),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
};
export default config;
