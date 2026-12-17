import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { NewsItem } from "@/lib/types";

/** News teaser card. Images are lazy-loaded (next/image default). */
export function NewsCard({ item, lang }: { item: NewsItem; lang: string }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-ink-200 bg-white shadow-sm">
      <Image
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        quality={60}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        className="aspect-video w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <time dateTime={item.date} className="text-sm text-ink-600">
          {formatDate(item.date, lang)}
        </time>
        <h3 className="mt-2 text-lg font-bold text-ink-900">
          {/* Stretched link: the whole card is tappable, but read as one link. */}
          <Link href={`/news/${item.slug}`} className="after:absolute after:inset-0 hover:underline">
            {item.title}
          </Link>
        </h3>
        <p className="mt-2 text-ink-700">{item.excerpt}</p>
      </div>
    </article>
  );
}
