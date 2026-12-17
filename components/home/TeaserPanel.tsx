import { ButtonLink } from "@/components/ui/ButtonLink";
import type { LinkItem } from "@/lib/types";

type Props = { title: string; body: string; links: LinkItem[]; headingId: string };

/**
 * Highlighted panel pointing to a phase-specific area of the site:
 * "For Delegates" in flagbearer phase, campaign tools in general phase.
 */
export function TeaserPanel({ title, body, links, headingId }: Props) {
  return (
    <div className="rounded-2xl border-l-8 border-primary-700 bg-white p-6 shadow-sm sm:p-8">
      <h2 id={headingId} className="text-2xl font-bold text-ink-900">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-lg text-ink-700">{body}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {links.map((link, i) => (
          <ButtonLink key={link.href} href={link.href} variant={i === 0 ? "primary" : "secondary"}>
            {link.label}
          </ButtonLink>
        ))}
      </div>
    </div>
  );
}
