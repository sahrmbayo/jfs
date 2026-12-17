import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShareButtons } from "@/components/news/ShareButtons";
import { Container } from "@/components/ui/Container";
import { getContent, getNews, getNewsItem } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/share";

export function generateStaticParams() {
  return getNews().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) return {};
  return buildMetadata({
    title: item.title,
    description: item.excerpt,
    path: `/news/${item.slug}`,
    image: item.image,
    type: "article",
    publishedTime: `${item.date}T00:00:00.000Z`,
  });
}

/** One story, with share links including WhatsApp. */
export default async function NewsArticlePage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) notFound();

  const { ui, site } = getContent();

  return (
    <article>
      <div className="bg-primary-800 py-10 text-white sm:py-14">
        <Container>
          <p className="text-sm font-semibold text-primary-100">
            {ui.publishedOn}{" "}
            <time dateTime={item.date}>{formatDate(item.date, site.lang)}</time>
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{item.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-primary-50">{item.excerpt}</p>
        </Container>
      </div>

      <Container className="max-w-3xl py-10">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          preload
          quality={60}
          sizes="(min-width: 768px) 768px, 100vw"
          className="aspect-video w-full rounded-xl object-cover"
        />
        <div className="mt-8 space-y-4 text-lg text-ink-700">
          {item.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-10 border-t border-ink-200 pt-8">
          <ShareButtons title={item.title} url={absoluteUrl(`/news/${item.slug}`)} ui={ui} />
        </div>

        <p className="mt-8">
          <Link href="/news" className="font-semibold text-primary-800 underline hover:no-underline">
            {ui.backToNews}
          </Link>
        </p>
      </Container>
    </article>
  );
}
