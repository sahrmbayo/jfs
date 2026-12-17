import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.campaign.overview.title,
  description: content.campaign.overview.intro,
  path: "/campaign",
});

/** Landing page for the general-election campaign tools. */
export default function CampaignPage() {
  const { overview } = getContent().campaign;

  return (
    <>
      <PageHeader title={overview.title} intro={overview.intro} />
      <Section>
        <ul className="grid gap-4 md:grid-cols-3">
          {overview.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="flex h-full flex-col rounded-xl border border-ink-200 p-5 hover:border-primary-700">
                <h2 className="text-xl font-bold text-ink-900">{link.label}</h2>
                <p className="mt-2 text-ink-700">{link.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
