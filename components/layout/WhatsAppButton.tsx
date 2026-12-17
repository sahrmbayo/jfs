import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappChatUrl } from "@/lib/share";

type Props = {
  number: string;
  message: string;
  label: string; // accessible name, e.g. "Chat with the campaign on WhatsApp"
  text?: string; // visible text; icon-only when omitted
  className?: string;
};

/** WhatsApp click-to-chat link (wa.me). Opens the WhatsApp app on phones. */
export function WhatsAppButton({ number, message, label, text, className = "" }: Props) {
  return (
    <a
      href={whatsappChatUrl(number, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-whatsapp px-3 font-semibold text-white hover:brightness-110 ${className}`}
    >
      <WhatsAppIcon />
      {text && <span>{text}</span>}
    </a>
  );
}
