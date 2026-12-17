"use client";

import { useMemo, useState } from "react";
import { formatDate } from "@/lib/format";
import type { CampaignEvent } from "@/lib/types";

type Props = {
  events: CampaignEvent[];
  districts: readonly string[];
  lang: string;
  labels: { filter: string; all: string; empty: string };
};

/** District filter for campaign events. Filtering happens in the browser. */
export function EventsList({ events, districts, lang, labels }: Props) {
  const [district, setDistrict] = useState("all");
  const visible = useMemo(
    () => (district === "all" ? events : events.filter((event) => event.district === district)),
    [district, events],
  );

  return (
    <div>
      <div className="max-w-sm">
        <label htmlFor="district-filter" className="block font-semibold text-ink-900">
          {labels.filter}
        </label>
        <select
          id="district-filter"
          value={district}
          onChange={(event) => setDistrict(event.target.value)}
          className="mt-2 w-full min-h-12 rounded-lg border border-ink-200 bg-white px-3 text-base"
        >
          <option value="all">{labels.all}</option>
          {districts.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 text-lg text-ink-700">{labels.empty}</p>
      ) : (
        <ul className="mt-8 grid gap-4">
          {visible.map((event) => (
            <li key={event.id} className="rounded-xl border border-ink-200 bg-white p-5">
              <p className="text-sm font-semibold text-primary-800">
                <time dateTime={event.date}>{formatDate(event.date, lang)}</time>
                {" · "}
                {event.time}
              </p>
              <h3 className="mt-1 text-lg font-bold text-ink-900">{event.title}</h3>
              <p className="mt-1 text-ink-700">
                {event.district} · {event.venue}
              </p>
              <p className="mt-2 text-ink-700">{event.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
