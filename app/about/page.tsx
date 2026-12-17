import Image from "next/image";
import { Timeline } from "@/components/about/Timeline";
import { DownloadLink } from "@/components/ui/DownloadLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.about.title,
  description: content.about.intro,
  path: "/about",
});

/** Biography, party service timeline and a downloadable bio. */
export default function AboutPage() {
  const { about } = getContent();

  return (
    <>
      <PageHeader title={about.title} intro={about.intro} />
      <Section title={about.bioTitle}>
        <div className="grid items-start gap-8 md:grid-cols-[240px_1fr]">
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            width={about.photo.width}
            height={about.photo.height}
            quality={60}
            sizes="240px"
            className="mx-auto w-full max-w-60 rounded-2xl"
          />
          <div className="space-y-4 text-lg text-ink-700">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>
      <Section title={about.serviceTitle} tone="tint">
        <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
          <Timeline items={about.timeline} />
          <DownloadLink pdf={about.bioPdf} />
        </div>
      </Section>
    </>
  );
}
