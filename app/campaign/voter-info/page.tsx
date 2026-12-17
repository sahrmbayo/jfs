import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.campaign.voterInfo.title,
  description: content.campaign.voterInfo.intro,
  path: "/campaign/voter-info",
});

/** Voting guidance. Official rules must be confirmed with the ECSL before launch. */
export default function VoterInfoPage() {
  const { voterInfo } = getContent().campaign;

  return (
    <>
      <PageHeader title={voterInfo.title} intro={voterInfo.intro} />
      <Section>
        <div className="max-w-3xl space-y-10">
          {voterInfo.sections.map((section, index) => (
            <section key={section.title} aria-labelledby={`voter-${index}`}>
              <h2 id={`voter-${index}`} className="text-2xl font-bold text-ink-900">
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
