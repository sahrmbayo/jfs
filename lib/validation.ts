/**
 * Server-side form checks. The browser uses basic HTML checks; this is the
 * real gate. Messages come from content/site.json so they can be translated.
 */
import { z } from "zod";
import type { FormsContent } from "./types";

/** 8–15 digits, optional leading +, spaces or hyphens allowed. */
function isPhone(value: string): boolean {
  if (!/^\+?[0-9][0-9\s-]{6,18}$/.test(value)) return false;
  const digits = value.replace(/\D/g, "").length;
  return digits >= 8 && digits <= 15;
}

export function contactSchema(errors: FormsContent["errors"]) {
  return z.object({
    name: z.string().trim().min(2, errors.nameInvalid).max(100, errors.nameInvalid),
    phone: z.string().trim().refine(isPhone, errors.phoneInvalid),
    email: z
      .string()
      .trim()
      .refine((value) => value === "" || z.email().safeParse(value).success, errors.emailInvalid),
    message: z.string().trim().min(10, errors.messageTooShort).max(2000, errors.messageTooLong),
    consent: z.literal(true, { error: errors.consentRequired }),
    /** Honeypot. Real visitors never fill this in. */
    website: z.string().optional(),
  });
}

export type ContactInput = z.infer<ReturnType<typeof contactSchema>>;
