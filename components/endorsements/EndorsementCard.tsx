import Image from "next/image";
import type { Endorsement } from "@/lib/types";

/** One endorsement. Quotes are published only with the person's written permission. */
export function EndorsementCard({ item }: { item: Endorsement }) {
  return (
    <figure className="flex h-full flex-col rounded-xl border border-ink-200 bg-white p-5 shadow-sm">
      <blockquote className="text-lg text-ink-900">
        <p>&ldquo;{item.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3 border-t border-ink-200 pt-4">
        {item.photo && (
          <Image
            src={item.photo.src}
            alt={item.photo.alt}
            width={48}
            height={48}
            quality={60}
            className="size-12 rounded-full object-cover"
          />
        )}
        <span>
          <span className="block font-bold text-ink-900">{item.name}</span>
          <span className="block text-sm text-ink-700">{item.role}</span>
          <span className="block text-sm text-ink-600">{item.location}</span>
        </span>
      </figcaption>
    </figure>
  );
}
