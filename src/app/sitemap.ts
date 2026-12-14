import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { servicePages, SERVICES_PATH } from "@/lib/services";

/**
 * The pages worth finding in search. /links and /summit are left out on
 * purpose (they're set to noindex), and /audit belongs to its own app.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("", 1),
    page(SERVICES_PATH, 0.9),
    ...servicePages.map((s) => page(s.href, 0.8)),
    page("/education", 0.8),
    page("/testimonials", 0.6),
  ];
}
