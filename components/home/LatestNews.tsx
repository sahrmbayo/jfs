import { NewsCard } from "@/components/news/NewsCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { NewsItem } from "@/lib/types";

/** The three most recent news stories. */
export function LatestNews({ items, lang, allNewsLabel }: { items: NewsItem[]; lang: string; allNewsLabel: string }) {
  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, 3).map((item) => (
          <li key={item.slug}>
            <NewsCard item={item} lang={lang} />
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <ButtonLink href="/news" variant="secondary">
          {allNewsLabel}
        </ButtonLink>
      </div>
    </>
  );
}
