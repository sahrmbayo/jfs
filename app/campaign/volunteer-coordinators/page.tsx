import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.campaign.coordinators.title,
  description: content.campaign.coordinators.intro,
  path: "/campaign/volunteer-coordinators",
});

/** District coordinators. Only list contacts the person has agreed to publish. */
export default function CoordinatorsPage() {
  const { coordinators } = getContent().campaign;

  return (
    <>
      <PageHeader title={coordinators.title} intro={coordinators.intro} />
      <Section>
        <ul className="grid gap-4 sm:grid-cols-2">
          {coordinators.items.map((person, index) => (
            <li key={index} className="rounded-xl border border-ink-200 p-5">
              <h2 className="text-lg font-bold text-ink-900">{person.district}</h2>
              <p className="mt-2 text-ink-900">{person.name}</p>
              <p className="text-ink-700">{person.contact}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
