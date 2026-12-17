import { DownloadIcon } from "@/components/ui/Icons";
import type { PdfItem } from "@/lib/types";

/** Link to a downloadable PDF, with a short note (file type, size, status). */
export function DownloadLink({ pdf }: { pdf: PdfItem }) {
  return (
    <a
      href={pdf.href}
      download
      className="flex min-h-16 items-center gap-4 rounded-xl border border-ink-200 bg-white p-4 shadow-sm hover:border-primary-700 hover:bg-primary-50"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-700 text-white">
        <DownloadIcon />
      </span>
      <span>
        <span className="block font-semibold text-ink-900">{pdf.label}</span>
        <span className="block text-sm text-ink-600">{pdf.note}</span>
      </span>
    </a>
  );
}
