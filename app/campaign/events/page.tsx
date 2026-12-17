import { EventsList } from "@/components/campaign/EventsList";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { DISTRICTS } from "@/lib/districts";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.campaign.events.title,
  description: content.campaign.events.intro,
  path: "/campaign/events",
});

/** Rallies and meetings, with a district filter. */
export default function EventsPage() {
  const { events } = getContent().campaign;
  const { ui, site } = getContent();
  const items = [...events.items].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <PageHeader title={events.title} intro={events.intro} />
      <Section>
        <EventsList
          events={items}
          districts={DISTRICTS}
          lang={site.lang}
          labels={{ filter: ui.filterByDistrict, all: ui.allDistricts, empty: ui.noEvents }}
        />
      </Section>
    </>
  );
}
