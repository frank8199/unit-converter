import type { MetadataRoute } from "next";

// Required for `output: "export"` so robots.txt is emitted as a static file.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://www.convertlive.org/sitemap.xml",
  };
}
