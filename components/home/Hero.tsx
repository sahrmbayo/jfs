import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import type { HomePhaseContent } from "@/lib/types";

/** Home page hero. Content (headline, CTAs, image) comes from the current phase. */
export function Hero({ hero }: { hero: HomePhaseContent["hero"] }) {
  return (
    <section aria-labelledby="hero-heading" className="bg-primary-800 text-white">
      <Container className="grid items-center gap-8 py-10 sm:py-14 md:grid-cols-[3fr_2fr] md:gap-12">
        <div>
          <p className="text-sm font-semibold tracking-wider text-primary-100 uppercase">{hero.eyebrow}</p>
          <h1 id="hero-heading" className="mt-3 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            {hero.headline}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-primary-50">{hero.subheadline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={hero.primaryCta.href} variant="light">
              {hero.primaryCta.label}
            </ButtonLink>
            {hero.secondaryCta && (
              <ButtonLink href={hero.secondaryCta.href} variant="outlineLight">
                {hero.secondaryCta.label}
              </ButtonLink>
            )}
          </div>
        </div>

        {/* Largest above-the-fold image: preloaded, and sized small on phones to save data. */}
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          width={hero.image.width}
          height={hero.image.height}
          preload
          quality={60}
          sizes="(min-width: 768px) 400px, 320px"
          className="mx-auto w-full max-w-xs rounded-2xl shadow-xl md:max-w-sm"
        />
      </Container>
    </section>
  );
}
