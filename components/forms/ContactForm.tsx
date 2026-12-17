"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormApiResponse, FormsContent } from "@/lib/types";
import { fieldClass, FormField } from "./FormField";

type Props = {
  forms: FormsContent;
  privacyLabel: string;
};

const inputDescribedBy = (id: string, hint?: string, error?: string) =>
  [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

/**
 * Contact form. HTML checks give instant feedback; the server is the real
 * check and returns one message per field. The honeypot is hidden from people
 * and skipped by the keyboard.
 */
export function ContactForm({ forms, privacyLabel }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFormError("");
    setErrors({});
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, phone, email, message, consent, website }),
      });
      const data = (await response.json()) as FormApiResponse;
      if (!response.ok || !data.ok) {
        setErrors(data.ok ? {} : (data.errors ?? {}));
        setFormError(data.ok ? forms.genericError : data.message);
        return;
      }
      setDone(true);
    } catch {
      setFormError(forms.networkError);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl bg-primary-50 p-6" role="status">
        <h3 className="text-xl font-bold text-primary-800">{forms.contact.successTitle}</h3>
        <p className="mt-2 text-ink-700">{forms.contact.successBody}</p>
      </div>
    );
  }

  const consentText = forms.contact.consentLabel;
  const marker = "privacy policy";
  const markerAt = consentText.toLowerCase().indexOf(marker);

  return (
    <form onSubmit={onSubmit} noValidate={false} className="relative space-y-5">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          {forms.honeypotLabel}
          <input value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <FormField id="name" label={forms.fields.name.label} requiredMark={forms.requiredMark} error={errors.name}>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
          value={name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={inputDescribedBy("name", undefined, errors.name)}
          onChange={(event) => setName(event.target.value)}
          className={fieldClass}
        />
      </FormField>

      <FormField
        id="phone"
        label={forms.fields.phone.label}
        requiredMark={forms.requiredMark}
        hint={forms.fields.phone.hint}
        error={errors.phone}
      >
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          value={phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={inputDescribedBy("phone", forms.fields.phone.hint, errors.phone)}
          onChange={(event) => setPhone(event.target.value)}
          className={fieldClass}
        />
      </FormField>

      <FormField id="email" label={forms.fields.email.label} error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={inputDescribedBy("email", undefined, errors.email)}
          onChange={(event) => setEmail(event.target.value)}
          className={fieldClass}
        />
      </FormField>

      <FormField id="message" label={forms.fields.message.label} requiredMark={forms.requiredMark} error={errors.message}>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          value={message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={inputDescribedBy("message", undefined, errors.message)}
          onChange={(event) => setMessage(event.target.value)}
          className={fieldClass}
        />
      </FormField>

      <div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            required
            checked={consent}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            onChange={(event) => setConsent(event.target.checked)}
            className="mt-1 size-5 shrink-0 accent-primary-700"
          />
          <span className="text-ink-700">
            {markerAt === -1 ? (
              consentText
            ) : (
              <>
                {consentText.slice(0, markerAt)}
                <Link href="/privacy" className="font-semibold text-primary-800 underline">
                  {privacyLabel}
                </Link>
                {consentText.slice(markerAt + marker.length)}
              </>
            )}
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1 text-sm font-medium text-red-800" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      {formError && (
        <p className="text-sm font-medium text-red-800" role="alert">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary-700 px-6 font-semibold text-white hover:bg-primary-800 disabled:opacity-70 sm:w-auto"
      >
        {sending ? forms.sending : forms.contact.submit}
      </button>
    </form>
  );
}
