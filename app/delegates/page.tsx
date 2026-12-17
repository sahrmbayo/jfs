import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { REGIONS } from "@/lib/districts";
import { buildMetadata } from "@/lib/metadata";
import { getPhase } from "@/lib/phase";

const content = getContent();

export const metadata = buildMetadata({
  title: content.delegates.title,
  description: content.delegates.intro,
  path: "/delegates",
});

/** Flagbearer phase only. Hidden with a 404 in the general and unity phases. */
export default function DelegatesPage() {
  if (getPhase() !== "flagbearer") notFound();

  const { delegates } = getContent();

  return (
    <>
      <PageHeader title={delegates.title} intro={delegates.intro} />
      <Section title={delegates.whyTitle}>
        <div className="max-w-3xl space-y-4 text-lg text-ink-700">
          {delegates.whyStatement.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section id="regions" title={delegates.regionsTitle} intro={delegates.regionsIntro} tone="tint">
        <ul className="grid gap-4 md:grid-cols-2">
          {REGIONS.map((region) => (
            <li key={region.id} className="rounded-xl border border-ink-200 bg-white p-5">
              <h3 className="text-lg font-bold text-ink-900">{region.name}</h3>
              <p className="mt-1 text-sm font-semibold text-primary-800">{region.districts.join(", ")}</p>
              <p className="mt-3 text-ink-700">{delegates.regionNotes[region.id]}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="wings" title={delegates.wingsTitle} intro={delegates.wingsIntro}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {delegates.wings.map((wing, index) => (
            <li key={index} className="rounded-xl border border-ink-200 p-5">
              <h3 className="text-lg font-bold text-ink-900">{wing.name}</h3>
              <p className="mt-2 text-ink-700">{wing.body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="tint">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-ink-900">{delegates.cta.title}</h2>
          <p className="mt-3 text-lg text-ink-700">{delegates.cta.body}</p>
          <div className="mt-6">
            <ButtonLink href={delegates.cta.button.href}>{delegates.cta.button.label}</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
