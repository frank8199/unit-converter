import type { NextConfig } from "next";

const htmlCacheControl =
  "public, max-age=3600, s-maxage=604800, stale-while-revalidate=2592000";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:lang(en|fr|es|de|ja|zh|ko|ar|hi|ru|pt|it|zh-TW)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: htmlCacheControl,
          },
        ],
      },
      {
        source: "/:lang(en|fr|es|de|ja|zh|ko|ar|hi|ru|pt|it|zh-TW)",
        headers: [
          {
            key: "Cache-Control",
            value: htmlCacheControl,
          },
        ],
      },
      {
        source: "/(robots.txt|sitemap.xml|ads.txt)",
        headers: [
          {
            key: "Cache-Control",
            value: htmlCacheControl,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
