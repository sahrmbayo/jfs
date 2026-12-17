import { EndorsementCard } from "@/components/endorsements/EndorsementCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.endorsements.title,
  description: content.endorsements.intro,
  path: "/endorsements",
});

/** Testimonials grouped by elders, chiefs, women and youth leaders. */
export default function EndorsementsPage() {
  const { endorsements } = getContent();

  return (
    <>
      <PageHeader title={endorsements.title} intro={endorsements.intro} />
      {endorsements.groups.map((group, index) => {
        const items = endorsements.items.filter((item) => item.group === group.id);
        if (items.length === 0) return null;
        return (
          <Section key={group.id} id={group.id} title={group.label} tone={index % 2 === 0 ? "white" : "tint"}>
            <ul className="grid gap-4 md:grid-cols-2">
              {items.map((item, index) => (
                <li key={`${group.id}-${index}`}>
                  <EndorsementCard item={item} />
                </li>
              ))}
            </ul>
          </Section>
        );
      })}
    </>
  );
}
