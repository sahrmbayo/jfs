import { CallToAction } from "@/components/home/CallToAction";
import { Hero } from "@/components/home/Hero";
import { LatestNews } from "@/components/home/LatestNews";
import { PriorityCards } from "@/components/home/PriorityCards";
import { TeaserPanel } from "@/components/home/TeaserPanel";
import { UnityMessage } from "@/components/home/UnityMessage";
import { VideoEmbed } from "@/components/media/VideoEmbed";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getContent, getNews } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { getPhase } from "@/lib/phase";
import type { HomeSection } from "@/lib/types";

export const metadata = buildMetadata({ path: "/" });

/**
 * Home page. The hero and the list/order of sections come from
 * content.home.byPhase[phase], so each phase can feature different things
 * without code changes.
 */
export default function HomePage() {
  const phase = getPhase();
  const content = getContent();
  const { home, ui, priorities, site } = content;
  const current = home.byPhase[phase];

  // Phase-only sections are also guarded here, in case the content lists them by mistake.
  function renderSection(key: HomeSection) {
    switch (key) {
      case "video":
        return (
          <Section key={key} id="video" title={home.video.title} intro={home.video.description}>
            <div className="max-w-3xl">
              <VideoEmbed
                youtubeId={home.video.youtubeId}
                title={home.video.title}
                poster={home.video.poster}
                labels={{ play: ui.playVideo, comingSoon: ui.videoComingSoon }}
              />
            </div>
          </Section>
        );
      case "priorities":
        return (
          <Section key={key} id="priorities" title={home.prioritiesTitle} intro={home.prioritiesIntro} tone="tint">
            <PriorityCards priorities={priorities} />
            <div className="mt-8">
              <ButtonLink href={home.prioritiesLink.href} variant="secondary">
                {home.prioritiesLink.label}
              </ButtonLink>
            </div>
          </Section>
        );
      case "delegates":
        if (phase !== "flagbearer") return null;
        return (
          <section key={key} aria-labelledby="delegates-heading" className="bg-primary-50 py-12 sm:py-16">
            <Container>
              <TeaserPanel
                headingId="delegates-heading"
                title={home.delegatesTeaser.title}
                body={home.delegatesTeaser.body}
                links={[home.delegatesTeaser.cta]}
              />
            </Container>
          </section>
        );
      case "campaign":
        if (phase !== "general") return null;
        return (
          <section key={key} aria-labelledby="campaign-heading" className="bg-primary-50 py-12 sm:py-16">
            <Container>
              <TeaserPanel
                headingId="campaign-heading"
                title={home.campaignTeaser.title}
                body={home.campaignTeaser.body}
                links={home.campaignTeaser.links}
              />
            </Container>
          </section>
        );
      case "unity":
        if (phase !== "unity") return null;
        return (
          <section key={key} aria-labelledby="unity-heading" className="py-12 sm:py-16">
            <Container>
              <UnityMessage title={home.unity.title} body={home.unity.body} winnerName={home.unity.winnerName} />
            </Container>
          </section>
        );
      case "news":
        return (
          <Section key={key} id="news" title={home.newsTitle}>
            <LatestNews items={getNews()} lang={site.lang} allNewsLabel={ui.allNews} />
          </Section>
        );
      case "cta":
        return <CallToAction key={key} {...current.cta} />;
    }
  }

  return (
    <>
      <Hero hero={current.hero} />
      {current.sections.map(renderSection)}
    </>
  );
}
