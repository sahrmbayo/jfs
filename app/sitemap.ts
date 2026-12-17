import type { MetadataRoute } from "next";
import { getContent, getNews } from "@/lib/content";
import { getPhase, isVisibleInPhase, type Phase } from "@/lib/phase";
import { absoluteUrl } from "@/lib/share";

/** Pages not in the main nav, with the phases they exist in. */
const EXTRA_PAGES: { path: string; phases: Phase[] }[] = [
  { path: "/privacy", phases: ["flagbearer", "general", "unity"] },
  { path: "/campaign/events", phases: ["general"] },
  { path: "/campaign/voter-info", phases: ["general"] },
  { path: "/campaign/volunteer-coordinators", phases: ["general"] },
];

/** Sitemap that only lists pages available in the current phase. */
export default function sitemap(): MetadataRoute.Sitemap {
  const phase = getPhase();
  const pages = [...getContent().nav.map((n) => ({ path: n.href, phases: n.phases })), ...EXTRA_PAGES]
    .filter((p) => isVisibleInPhase(p.phases, phase))
    .map((p) => ({ url: absoluteUrl(p.path) }));

  const news = getNews().map((n) => ({ url: absoluteUrl(`/news/${n.slug}`), lastModified: n.date }));

  return [...pages, ...news];
}
