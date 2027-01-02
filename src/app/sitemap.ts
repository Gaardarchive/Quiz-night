import type { MetadataRoute } from "next";

const DK_ORIGIN = "https://gaardarchive.dk";
const COM_ORIGIN = "https://gaardarchive.com";

const PUBLIC_PATHS = ["", "/create", "/quizzes", "/tv", "/join", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of PUBLIC_PATHS) {
    entries.push({
      url: `${COM_ORIGIN}/en${path}`,
      lastModified: now,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" || path === "/create" ? 1 : 0.7,
      alternates: {
        languages: {
          en: `${COM_ORIGIN}/en${path}`,
          da: `${DK_ORIGIN}/da${path}`,
        },
      },
    });
    entries.push({
      url: `${DK_ORIGIN}/da${path}`,
      lastModified: now,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" || path === "/create" ? 1 : 0.7,
      alternates: {
        languages: {
          en: `${COM_ORIGIN}/en${path}`,
          da: `${DK_ORIGIN}/da${path}`,
        },
      },
    });
  }

  return entries;
}
