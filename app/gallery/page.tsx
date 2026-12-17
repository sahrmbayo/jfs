import Image from "next/image";
import { VideoEmbed } from "@/components/media/VideoEmbed";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.gallery.title,
  description: content.gallery.intro,
  path: "/gallery",
});

/** Photos load lazily. Videos stay as a poster until the visitor taps play. */
export default function GalleryPage() {
  const { gallery, ui } = getContent();

  return (
    <>
      <PageHeader title={gallery.title} intro={gallery.intro} />
      <Section title={gallery.photosTitle}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.photos.map((photo, index) => (
            <li key={index}>
              <figure className="overflow-hidden rounded-xl border border-ink-200 bg-white shadow-sm">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  quality={60}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-sm text-ink-700">{photo.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={gallery.videosTitle} tone="tint">
        <ul className="grid gap-6 lg:grid-cols-2">
          {gallery.videos.map((video, index) => (
            <li key={index}>
              <h3 className="mb-3 text-lg font-bold text-ink-900">{video.title}</h3>
              <VideoEmbed
                youtubeId={video.youtubeId}
                title={video.title}
                poster={video.poster}
                labels={{ play: ui.playVideo, comingSoon: ui.videoComingSoon }}
              />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
