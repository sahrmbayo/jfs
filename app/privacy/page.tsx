import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.privacy.title,
  description: content.privacy.intro,
  path: "/privacy",
});

/** What the site collects, why, and how to ask for it to be deleted. */
export default function PrivacyPage() {
  const { privacy } = getContent();

  return (
    <>
      <PageHeader title={privacy.title} intro={privacy.intro} />
      <Section>
        <p className="text-sm font-semibold text-ink-600">{privacy.updated}</p>
        <div className="mt-8 max-w-3xl space-y-10">
          {privacy.sections.map((section, index) => (
            <section key={section.title} aria-labelledby={`privacy-${index}`}>
              <h2 id={`privacy-${index}`} className="text-2xl font-bold text-ink-900">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-lg text-ink-700">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
