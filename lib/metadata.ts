/**
 * Per-page metadata with Open Graph and Twitter tags, so links preview well
 * on WhatsApp and Facebook. Next.js replaces (not merges) openGraph objects
 * between layout and page, so every page sets the full set here.
 */
import type { Metadata } from "next";
import { getContent } from "./content";
import type { ImageItem } from "./types";

type PageMetaInput = {
  title?: string; // omit on the home page to use the default title
  description?: string;
  path: string;
  image?: ImageItem; // defaults to the generated brand image at /og
  type?: "website" | "article";
  publishedTime?: string;
};

export function buildMetadata({ title, description, path, image, type = "website", publishedTime }: PageMetaInput): Metadata {
  const { site, meta } = getContent();
  const desc = description ?? site.description;
  const fullTitle = title ? meta.titleTemplate.replace("%s", title) : meta.defaultTitle;

  // SVG placeholders preview poorly on WhatsApp, so those pages keep the PNG at /og.
  const shareImage = image && !image.src.endsWith(".svg") ? image : undefined;
  const ogImage = shareImage
    ? { url: shareImage.src, width: shareImage.width, height: shareImage.height, alt: shareImage.alt }
    : { url: "/og", width: 1200, height: 630, alt: meta.ogImageAlt };

  return {
    title: title ?? { absolute: meta.defaultTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: path,
      siteName: site.candidateName,
      locale: site.ogLocale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImage.url],
    },
  };
}
