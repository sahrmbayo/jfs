import { DownloadLink } from "@/components/ui/DownloadLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.vision.title,
  description: content.vision.intro,
  path: "/vision",
});

/** Priorities in full, plus the one-page summary and manifesto downloads. */
export default function VisionPage() {
  const { vision, priorities } = getContent();

  return (
    <>
      <PageHeader title={vision.title} intro={vision.intro} />
      {priorities.map((priority, index) => (
        <Section key={priority.id} id={priority.id} title={priority.title} tone={index % 2 === 0 ? "white" : "tint"}>
          <div className="max-w-3xl space-y-4 text-lg text-ink-700">
            <p className="font-medium text-ink-900">{priority.summary}</p>
            {priority.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>
      ))}
      <Section id="downloads" title={vision.downloadsTitle}>
        <ul className="grid gap-4 sm:grid-cols-2">
          <li>
            <DownloadLink pdf={vision.summaryPdf} />
          </li>
          <li>
            <DownloadLink pdf={vision.manifestoPdf} />
          </li>
        </ul>
      </Section>
    </>
  );
}
