import Link from "next/link";
import type { Priority } from "@/lib/types";

/** Grid of 3–4 priority cards. Each links to its detail on the vision page. */
export function PriorityCards({ priorities }: { priorities: Priority[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {priorities.map((p, i) => (
        <li key={p.id}>
          <Link
            href={`/vision#${p.id}`}
            className="flex h-full flex-col rounded-xl border border-ink-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-primary-700 font-bold text-white">
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-bold text-ink-900">{p.title}</h3>
            <p className="mt-2 text-ink-700">{p.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
