"use client";

import { useState } from "react";
import { LinkIcon } from "@/components/ui/Icons";

type Props = {
  url: string;
  label: string;
  copiedLabel: string;
};

/** Copies the story URL. Announces the result for screen readers. */
export function CopyLinkButton({ url, label, copiedLabel }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      // Some mobile browsers block the clipboard API. Fall back to a selection copy.
      const area = document.createElement("textarea");
      area.value = url;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      ok = document.execCommand("copy");
      area.remove();
    }
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink-200 px-4 font-semibold text-ink-900 hover:border-primary-700 hover:bg-primary-50"
    >
      <LinkIcon />
      {copied ? copiedLabel : label}
    </button>
  );
}
