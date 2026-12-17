import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { getContent } from "@/lib/content";

/** Shown for unknown URLs and for pages hidden in the current campaign phase. */
export default function NotFound() {
  const { notFound } = getContent();
  return (
    <Container className="py-20 text-center">
      <h1 className="text-3xl font-bold text-ink-900">{notFound.title}</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-ink-700">{notFound.body}</p>
      <div className="mt-8">
        <ButtonLink href={notFound.homeLink.href}>{notFound.homeLink.label}</ButtonLink>
      </div>
    </Container>
  );
}
