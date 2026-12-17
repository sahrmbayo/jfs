import { FacebookIcon, WhatsAppIcon, XIcon } from "@/components/ui/Icons";
import { facebookShareUrl, whatsappShareUrl, xShareUrl } from "@/lib/share";
import type { UiContent } from "@/lib/types";
import { CopyLinkButton } from "./CopyLinkButton";

type Props = {
  title: string;
  url: string;
  ui: UiContent;
};

const outline =
  "inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink-200 px-4 font-semibold text-ink-900 hover:border-primary-700 hover:bg-primary-50";

/** WhatsApp, Facebook, X and copy-link. Plain links, no share scripts. */
export function ShareButtons({ title, url, ui }: Props) {
  const links = [
    {
      href: whatsappShareUrl(title, url),
      label: ui.shareWhatsapp,
      className:
        "inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-4 font-semibold text-white hover:brightness-110",
      icon: <WhatsAppIcon />,
    },
    { href: facebookShareUrl(url), label: ui.shareFacebook, className: outline, icon: <FacebookIcon /> },
    { href: xShareUrl(title, url), label: ui.shareX, className: outline, icon: <XIcon /> },
  ];

  return (
    <div>
      <h2 className="text-lg font-bold text-ink-900">{ui.shareTitle}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} ${ui.opensInNewTab}`} className={link.className}>
              {link.icon}
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <CopyLinkButton url={url} label={ui.copyLink} copiedLabel={ui.linkCopied} />
        </li>
      </ul>
    </div>
  );
}
