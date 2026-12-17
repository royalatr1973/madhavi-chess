import type { MetadataRoute } from "next";
import { collections, programs } from "@/lib/programs";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/collections",
    "/collections/all",
    ...collections.map((c) => `/collections/${c.slug}`),
    ...programs.map((p) => `/programs/${p.slug}`),
    "/puzzles",
    "/tournaments",
    "/book",
    "/pages/about-us",
    "/pages/contact-us",
    "/pages/privacy-policy",
    "/pages/terms-conditions",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
