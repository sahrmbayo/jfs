import type { TimelineItem } from "@/lib/types";

/** Party service and track record, oldest to newest as listed in the content. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="border-l-4 border-primary-700">
      {items.map((item, index) => (
        <li key={index} className="relative pb-8 pl-6 last:pb-0">
          <span aria-hidden className="absolute top-1.5 -left-[9px] size-3.5 rounded-full border-2 border-white bg-primary-700" />
          <p className="text-sm font-semibold text-primary-800">{item.period}</p>
          <h3 className="mt-1 text-lg font-bold text-ink-900">{item.title}</h3>
          <p className="mt-1 text-ink-700">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
