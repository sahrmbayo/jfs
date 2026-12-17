/**
 * Content loader. Import from server components and route handlers only:
 * client components receive the copy they need as props, so the full
 * content file is never shipped to the browser.
 */
import siteEn from "@/content/site.json";
import { siteContentSchema, type SiteContent } from "./content-schema";
import { DISTRICTS } from "./districts";
import type { Locale } from "./types";

function load(raw: unknown, file: string): SiteContent {
  const result = siteContentSchema.safeParse(raw);
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid content in ${file}:\n${issues}`);
  }

  // Cross-field checks the schema can't express on its own.
  const content = result.data;
  const groupIds = new Set(content.endorsements.groups.map((g) => g.id));
  for (const e of content.endorsements.items) {
    if (!groupIds.has(e.group)) throw new Error(`${file}: endorsement group "${e.group}" is not defined`);
  }
  for (const ev of content.campaign.events.items) {
    if (!DISTRICTS.includes(ev.district)) throw new Error(`${file}: event district "${ev.district}" is not a district`);
  }
  const slugs = content.news.items.map((n) => n.slug);
  if (new Set(slugs).size !== slugs.length) throw new Error(`${file}: duplicate news slug`);

  return content;
}

const byLocale: Record<Locale, SiteContent> = {
  en: load(siteEn, "content/site.json"),
  // TODO(krio): kri: load(siteKri, "content/site.kri.json"),
};

export function getContent(locale: Locale = "en"): SiteContent {
  return byLocale[locale];
}

/** News sorted newest first. */
export function getNews(locale: Locale = "en") {
  return [...getContent(locale).news.items].sort((a, b) => b.date.localeCompare(a.date));
}

export function getNewsItem(slug: string, locale: Locale = "en") {
  return getContent(locale).news.items.find((n) => n.slug === slug);
}
