import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { getContent } from "@/lib/content";
import { getPhase, isVisibleInPhase } from "@/lib/phase";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { WhatsAppButton } from "./WhatsAppButton";

/** Sticky site header. Menu items are filtered by the current campaign phase. */
export function Header() {
  const { site, nav, ui, contact } = getContent();
  const phase = getPhase();
  const items = nav.filter((item) => isVisibleInPhase(item.phases, phase));

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/95 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between gap-3">
        {/* TODO(brand): replace the text wordmark with the campaign logo (SVG preferred). */}
        <Link href="/" className="flex min-w-0 items-center gap-2 font-bold text-primary-800">
          <span className="rounded bg-primary-700 px-2 py-1 text-xs tracking-wider text-white">{site.partyShort}</span>
          <span className="truncate text-base sm:text-lg">{site.shortName}</span>
        </Link>

        <nav aria-label={ui.mainNavLabel} className="hidden xl:block">
          <NavLinks items={items} orientation="horizontal" />
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <WhatsAppButton
            number={contact.whatsappNumber}
            message={contact.whatsappMessage}
            label={ui.whatsappLabel}
            text={ui.whatsappShort}
            className="text-sm max-sm:[&>span]:hidden"
          />
          <MobileMenu items={items} labels={{ open: ui.menuOpen, close: ui.menuClose, nav: ui.mainNavLabel }} />
        </div>
      </Container>
    </header>
  );
}
