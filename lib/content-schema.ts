/**
 * zod schema for /content/site.json.
 *
 * Every piece of user-facing copy lives in the content file so a Krio version
 * (site.kri.json) can be added later with the same shape. The schema is
 * checked at build time; a typo or missing field fails the build instead of
 * silently rendering a broken page. Objects are strict, so misspelled keys
 * are rejected too.
 */
import { z } from "zod";
import { PHASES } from "./phase";

const obj = z.strictObject;
const text = z.string().min(1);
const paragraphs = z.array(text).min(1);

const phaseSchema = z.enum(PHASES);

const linkSchema = obj({ label: text, href: text });

const imageSchema = obj({
  src: text,
  alt: z.string(), // empty string allowed only for purely decorative images
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const pdfSchema = obj({ label: text, href: text, note: text });

const homeSectionSchema = z.enum([
  "video",
  "priorities",
  "delegates",
  "campaign",
  "unity",
  "news",
  "cta",
]);

const homePhaseSchema = obj({
  hero: obj({
    eyebrow: text,
    headline: text,
    subheadline: text,
    primaryCta: linkSchema,
    secondaryCta: linkSchema.optional(),
    image: imageSchema,
  }),
  sections: z.array(homeSectionSchema).min(1),
  cta: obj({ title: text, body: text, button: linkSchema }),
});

const fieldSchema = obj({ label: text, hint: z.string().optional(), placeholder: z.string().optional() });

export const siteContentSchema = obj({
  site: obj({
    candidateName: text,
    shortName: text,
    slogan: text,
    partyName: text,
    partyShort: text,
    description: text,
    campaignCommitteeName: text,
    lang: text,
    ogLocale: text,
  }),

  meta: obj({ titleTemplate: text, defaultTitle: text, ogImageAlt: text }),

  contact: obj({
    phone: text,
    phoneDisplay: text,
    whatsappNumber: z.string().regex(/^\d{8,15}$/, "Digits only, with country code, e.g. 23276000000"),
    whatsappMessage: text,
    email: z.email(),
    addressLines: paragraphs,
    officeHours: text,
  }),

  social: z.array(
    obj({
      platform: z.enum(["facebook", "x", "instagram", "youtube", "tiktok"]),
      label: text,
      href: z.url(),
    }),
  ),

  nav: z.array(obj({ label: text, href: text, phases: z.array(phaseSchema).min(1) })).min(1),

  ui: obj({
    skipToContent: text,
    mainNavLabel: text,
    menuOpen: text,
    menuClose: text,
    whatsappLabel: text,
    whatsappShort: text,
    readMore: text,
    allNews: text,
    backToNews: text,
    publishedOn: text,
    shareTitle: text,
    shareWhatsapp: text,
    shareFacebook: text,
    shareX: text,
    copyLink: text,
    linkCopied: text,
    playVideo: text,
    videoComingSoon: text,
    filterByDistrict: text,
    allDistricts: text,
    noEvents: text,
    opensInNewTab: text,
    placeholderNotice: text,
  }),

  footer: obj({
    tagline: text,
    contactTitle: text,
    followTitle: text,
    linksTitle: text,
    privacyLabel: text,
    copyright: text,
  }),

  home: obj({
    byPhase: obj({ flagbearer: homePhaseSchema, general: homePhaseSchema, unity: homePhaseSchema }),
    video: obj({ title: text, description: text, youtubeId: z.string(), poster: imageSchema }),
    prioritiesTitle: text,
    prioritiesIntro: text,
    prioritiesLink: linkSchema,
    newsTitle: text,
    delegatesTeaser: obj({ title: text, body: text, cta: linkSchema }),
    campaignTeaser: obj({ title: text, body: text, links: z.array(linkSchema).min(1) }),
    unity: obj({ title: text, body: paragraphs, winnerName: text }),
  }),

  priorities: z
    .array(obj({ id: text, title: text, summary: text, details: paragraphs }))
    .min(3)
    .max(4),

  about: obj({
    title: text,
    intro: text,
    photo: imageSchema,
    bioTitle: text,
    bio: paragraphs,
    serviceTitle: text,
    timeline: z.array(obj({ period: text, title: text, description: text })).min(1),
    bioPdf: pdfSchema,
  }),

  vision: obj({
    title: text,
    intro: text,
    downloadsTitle: text,
    summaryPdf: pdfSchema,
    manifestoPdf: pdfSchema,
  }),

  endorsements: obj({
    title: text,
    intro: text,
    groups: z.array(obj({ id: text, label: text })).min(1),
    items: z.array(
      obj({ name: text, role: text, location: text, group: text, quote: text, photo: imageSchema.optional() }),
    ),
  }),

  news: obj({
    title: text,
    intro: text,
    items: z
      .array(
        obj({
          slug: z.string().regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and hyphens only"),
          title: text,
          date: z.iso.date(),
          excerpt: text,
          body: paragraphs,
          image: imageSchema,
        }),
      )
      .min(1),
  }),

  gallery: obj({
    title: text,
    intro: text,
    photosTitle: text,
    videosTitle: text,
    photos: z.array(imageSchema.extend({ caption: text })),
    videos: z.array(obj({ title: text, youtubeId: z.string(), poster: imageSchema })),
  }),

  getInvolved: obj({
    title: text,
    intro: text,
    ways: z.array(obj({ title: text, body: text })),
    formTitle: text,
  }),

  contactPage: obj({
    title: text,
    intro: text,
    officeTitle: text,
    formTitle: text,
    whatsappCta: text,
  }),

  forms: obj({
    honeypotLabel: text,
    requiredMark: text,
    sending: text,
    networkError: text,
    genericError: text,
    fields: obj({
      name: fieldSchema,
      phone: fieldSchema,
      email: fieldSchema,
      district: fieldSchema,
      interest: fieldSchema,
      message: fieldSchema,
    }),
    interestOptions: obj({ supporter: text, volunteer: text }),
    districtOutsideSL: text,
    signup: obj({ consentLabel: text, submit: text, successTitle: text, successBody: text }),
    contact: obj({ consentLabel: text, submit: text, successTitle: text, successBody: text }),
    errors: obj({
      required: text,
      nameInvalid: text,
      phoneInvalid: text,
      emailInvalid: text,
      districtInvalid: text,
      interestInvalid: text,
      messageTooShort: text,
      messageTooLong: text,
      consentRequired: text,
      badRequest: text,
    }),
  }),

  delegates: obj({
    title: text,
    intro: text,
    whyTitle: text,
    whyStatement: paragraphs,
    regionsTitle: text,
    regionsIntro: text,
    regionNotes: z.record(text, text),
    wingsTitle: text,
    wingsIntro: text,
    wings: z.array(obj({ name: text, body: text })).min(1),
    cta: obj({ title: text, body: text, button: linkSchema }),
  }),

  campaign: obj({
    disclaimer: text,
    overview: obj({
      title: text,
      intro: text,
      links: z.array(obj({ label: text, href: text, body: text })).min(1),
    }),
    events: obj({
      title: text,
      intro: text,
      items: z.array(
        obj({
          id: text,
          title: text,
          date: z.iso.date(),
          time: text,
          district: text,
          venue: text,
          description: text,
        }),
      ),
    }),
    voterInfo: obj({
      title: text,
      intro: text,
      sections: z.array(obj({ title: text, body: paragraphs })).min(1),
    }),
    coordinators: obj({
      title: text,
      intro: text,
      items: z.array(obj({ district: text, name: text, contact: text })),
    }),
  }),

  privacy: obj({
    title: text,
    updated: text,
    intro: text,
    sections: z.array(obj({ title: text, body: paragraphs })).min(1),
  }),

  notFound: obj({ title: text, body: text, homeLink: linkSchema }),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
