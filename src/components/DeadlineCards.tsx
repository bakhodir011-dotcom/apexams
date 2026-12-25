"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { REGISTRATION_DEADLINES } from "@/lib/config";

export default function DeadlineCards({ t }: { t: Dictionary }) {
  // Pages are pre-built, so open/closed is decided in the visitor's browser.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);

  const standardClosed = now !== null && now > Date.parse(REGISTRATION_DEADLINES.standard);
  const lateClosed = now !== null && now > Date.parse(REGISTRATION_DEADLINES.late);
  const cards = [
    { label: t.dates.standardLabel, date: t.dates.standardDate, closed: standardClosed, open: now !== null && !standardClosed },
    { label: t.dates.lateLabel, date: t.dates.lateDate, closed: lateClosed, open: standardClosed && !lateClosed },
  ];

  return (
    <div className="mx-auto mt-4 grid max-w-2xl gap-4 sm:grid-cols-2">
      {cards.map((c) => (
        <div
          key={c.label}
          className={`rounded-2xl border p-5 ${c.closed ? "border-slate-200 bg-slate-50" : "border-brand-200 bg-brand-50"}`}
        >
          <div className="flex items-start justify-between gap-2">
            <span className={`text-xs font-bold uppercase tracking-wide ${c.closed ? "text-slate-500" : "text-brand-700"}`}>
              {c.label}
            </span>
            {(c.open || c.closed) && (
              <span
                className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  c.closed ? "bg-slate-200 text-slate-600" : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {c.closed ? t.dates.closedStatus : t.dates.openStatus}
              </span>
            )}
          </div>
          <p className={`mt-2 text-lg font-extrabold ${c.closed ? "text-slate-500 line-through" : "text-slate-900"}`}>{c.date}</p>
        </div>
      ))}
    </div>
  );
}
