/**
 * Shared types. Content types are inferred from the zod schema so the schema
 * stays the single source of truth.
 */
import type { SiteContent } from "./content-schema";

export type { Phase } from "./phase";
export type { SiteContent };

export type NavItem = SiteContent["nav"][number];
export type LinkItem = SiteContent["home"]["prioritiesLink"];
export type ImageItem = SiteContent["about"]["photo"];
export type PdfItem = SiteContent["about"]["bioPdf"];
export type HomePhaseContent = SiteContent["home"]["byPhase"]["flagbearer"];
export type HomeSection = HomePhaseContent["sections"][number];
export type Priority = SiteContent["priorities"][number];
export type NewsItem = SiteContent["news"]["items"][number];
export type Endorsement = SiteContent["endorsements"]["items"][number];
export type TimelineItem = SiteContent["about"]["timeline"][number];
export type CampaignEvent = SiteContent["campaign"]["events"]["items"][number];
export type SocialLink = SiteContent["social"][number];
export type FormsContent = SiteContent["forms"];
export type UiContent = SiteContent["ui"];

export type Locale = "en"; // TODO(krio): add "kri" when site.kri.json exists

/** JSON returned by the public form API routes. Never contains personal data. */
export type FormApiResponse =
  | { ok: true }
  | { ok: false; message: string; errors?: Record<string, string> };
