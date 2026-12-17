import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SocialIcons } from "@/components/ui/Icons";
import { getContent } from "@/lib/content";
import { getPhase, isVisibleInPhase } from "@/lib/phase";
import { WhatsAppButton } from "./WhatsAppButton";

/** Site footer: links, contact details, WhatsApp, social profiles, privacy. */
export function Footer() {
  const { site, nav, footer, contact, social, ui } = getContent();
  const phase = getPhase();
  const links = nav.filter((item) => item.href !== "/" && isVisibleInPhase(item.phases, phase));

  // TODO(donations): do NOT add a "Donate" link until donations have legal
  // review and a local mobile money integration (Orange Money, Afrimoney).

  return (
    <footer className="mt-auto bg-primary-900 text-primary-50">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-white">{site.candidateName}</p>
          <p className="mt-2">{footer.tagline}</p>
          <p className="mt-1 text-sm">
            {site.partyName} ({site.partyShort})
          </p>
        </div>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className="font-semibold text-white">
            {footer.linksTitle}
          </h2>
          <ul className="mt-3 space-y-2">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold text-white">{footer.contactTitle}</h2>
          <address className="mt-3 space-y-2 not-italic">
            <p>
              {contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p>
              <a href={`tel:${contact.phone}`} className="hover:underline">
                {contact.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="break-all hover:underline">
                {contact.email}
              </a>
            </p>
          </address>
          <WhatsAppButton
            number={contact.whatsappNumber}
            message={contact.whatsappMessage}
            label={ui.whatsappLabel}
            text={ui.whatsappShort}
            className="mt-4"
          />
        </div>

        <div>
          <h2 className="font-semibold text-white">{footer.followTitle}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {social.map((s) => {
              const Icon = SocialIcons[s.platform];
              return (
                <li key={s.platform}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} ${ui.opensInNewTab}`}
                    className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <Link href="/privacy" className="underline hover:no-underline">
            {footer.privacyLabel}
          </Link>
        </Container>
      </div>
    </footer>
  );
}
