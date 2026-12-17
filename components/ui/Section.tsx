import { Container } from "./Container";

type SectionProps = {
  title?: string;
  intro?: string;
  id?: string;
  tone?: "white" | "tint";
  children: React.ReactNode;
};

/** Page section with optional heading. Heading id is used for aria-labelledby. */
export function Section({ title, intro, id, tone = "white", children }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={`scroll-mt-20 py-12 sm:py-16 ${tone === "tint" ? "bg-primary-50" : "bg-white"}`}
    >
      <Container>
        {title && (
          <div className="mb-8 max-w-2xl">
            <h2 id={headingId} className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              {title}
            </h2>
            {intro && <p className="mt-3 text-lg text-ink-700">{intro}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
