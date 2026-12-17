import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import type { LinkItem } from "@/lib/types";

type Props = { title: string; body: string; button: LinkItem };

/** Full-width call-to-action band (blue accent). */
export function CallToAction({ title, body, button }: Props) {
  return (
    <section aria-labelledby="cta-heading" className="bg-accent-700 py-12 text-white sm:py-16">
      <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 id="cta-heading" className="text-2xl font-bold sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-lg text-accent-50">{body}</p>
        </div>
        <ButtonLink href={button.href} variant="light" className="shrink-0">
          {button.label}
        </ButtonLink>
      </Container>
    </section>
  );
}
