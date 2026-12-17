import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { getPhase } from "@/lib/phase";

/**
 * General-election section. Every /campaign page is a 404 in the other phases.
 * The disclaimer sits at the bottom of this section, above the site footer.
 */
export default function CampaignLayout({ children }: LayoutProps<"/campaign">) {
  if (getPhase() !== "general") notFound();

  const { campaign } = getContent();
  const links = [{ href: "/campaign", label: campaign.overview.title }, ...campaign.overview.links];

  return (
    <>
      <nav aria-label={campaign.overview.title} className="border-b border-ink-200 bg-primary-50">
        <ul className="mx-auto flex w-full max-w-6xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          {links.map((link) => (
            <li key={link.href} className="shrink-0">
              <Link href={link.href} className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold text-primary-800 hover:bg-white">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
      <p className="bg-ink-900 px-4 py-4 text-center text-sm text-white">{campaign.disclaimer}</p>
    </>
  );
}
