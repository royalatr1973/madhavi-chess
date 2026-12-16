import type { MetadataRoute } from "next";
import { courses } from "@/lib/courses";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/classes", "/courses", "/puzzles", "/tournaments", "/about", "/book", "/contact", "/privacy", "/terms", "/refunds"];
  return [...paths, ...courses.map((c) => `/courses/${c.slug}`)].map((p) => ({ url: `${site.url}${p}` }));
}
