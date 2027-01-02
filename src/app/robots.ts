import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/*/room/", "/*/tv/pair/", "/*/custom/"],
      },
    ],
    sitemap: [
      "https://gaardarchive.com/sitemap.xml",
      "https://gaardarchive.dk/sitemap.xml",
    ],
  };
}
