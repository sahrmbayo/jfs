"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "@/components/ui/Icons";
import type { ImageItem } from "@/lib/types";

type Props = {
  youtubeId: string; // empty string shows a "coming soon" poster
  title: string;
  poster: ImageItem;
  labels: { play: string; comingSoon: string };
};

/**
 * Tap-to-load YouTube player. Shows only a local poster image until the
 * visitor taps play, which saves roughly 500 KB+ of YouTube scripts per
 * embed on first load. Never autoplays on page load.
 */
export function VideoEmbed({ youtubeId, title, poster, labels }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing && youtubeId) {
    return (
      <div className="aspect-video overflow-hidden rounded-xl bg-black">
        <iframe
          className="size-full"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-primary-100">
      <Image
        src={poster.src}
        alt={poster.alt}
        fill
        sizes="(min-width: 1024px) 768px, 100vw"
        quality={60}
        className="object-cover"
      />
      {youtubeId ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${labels.play}: ${title}`}
          className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-primary-700 text-white shadow-lg">
            <PlayIcon />
          </span>
        </button>
      ) : (
        <p className="absolute inset-x-0 bottom-0 bg-black/70 px-4 py-2 text-center text-sm font-medium text-white">
          {labels.comingSoon}
        </p>
      )}
    </div>
  );
}
