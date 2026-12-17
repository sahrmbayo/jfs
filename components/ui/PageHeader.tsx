import { Container } from "./Container";

/** Coloured title band at the top of inner pages. Holds the page's single h1. */
export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="bg-primary-800 py-10 text-white sm:py-14">
      <Container>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-lg text-primary-50">{intro}</p>}
      </Container>
    </div>
  );
}
