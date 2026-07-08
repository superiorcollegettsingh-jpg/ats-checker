import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/blog/how-ats-resume-screening-works",
    "/blog/ats-friendly-resume-format",
    "/blog/resume-keywords-from-job-description",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.6,
  }));
}
