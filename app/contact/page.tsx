import { ContactForm } from "@/components/forms/ContactForm";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const content = getContent();

export const metadata = buildMetadata({
  title: content.contactPage.title,
  description: content.contactPage.intro,
  path: "/contact",
});

/** Office details, WhatsApp, and the contact form. */
export default function ContactPage() {
  const { contactPage, contact, forms, footer, ui } = getContent();

  return (
    <>
      <PageHeader title={contactPage.title} intro={contactPage.intro} />
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-bold text-ink-900">{contactPage.officeTitle}</h2>
            <address className="mt-4 space-y-3 not-italic text-lg text-ink-700">
              <p>
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p>{contact.officeHours}</p>
              <p>
                <a href={`tel:${contact.phone}`} className="font-semibold text-primary-800 underline">
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${contact.email}`} className="font-semibold text-primary-800 underline">
                  {contact.email}
                </a>
              </p>
            </address>
            <WhatsAppButton
              number={contact.whatsappNumber}
              message={contact.whatsappMessage}
              label={ui.whatsappLabel}
              text={contactPage.whatsappCta}
              className="mt-6"
            />
          </div>
          <div>
            <h2 className="mb-6 text-2xl font-bold text-ink-900">{contactPage.formTitle}</h2>
            <ContactForm forms={forms} privacyLabel={footer.privacyLabel} />
          </div>
        </div>
      </Section>
    </>
  );
}
