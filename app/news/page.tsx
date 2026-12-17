import { NewsCard } from "@/components/news/NewsCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent, getNews } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.news.title,
  description: content.news.intro,
  path: "/news",
});

/** All stories, newest first. */
export default function NewsPage() {
  const { news, site } = getContent();

  return (
    <>
      <PageHeader title={news.title} intro={news.intro} />
      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {getNews().map((item) => (
            <li key={item.slug}>
              <NewsCard item={item} lang={site.lang} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
