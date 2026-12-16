"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { formatSlot, nextSlotInstant } from "@/lib/time";
import { useZone, ZoneSelect, zoneLabel } from "./Prefs";

export function useSlots() {
  const [zone, , ready] = useZone();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const t = setTimeout(tick, 0);
    const i = setInterval(tick, 60 * 60 * 1000);
    return () => {
      clearTimeout(t);
      clearInterval(i);
    };
  }, []);
  if (!ready || !now) return { zone, slots: null };
  const slots = site.weeklySlots
    .map((s) => nextSlotInstant(s.day, s.time, site.scheduleTimeZone, now))
    .filter((d): d is Date => d !== null)
    .sort((a, b) => a.getTime() - b.getTime())
    .map((d) => ({ key: d.toISOString(), ...formatSlot(d, zone) }));
  return { zone, slots };
}

export function Schedule({ compact = false }: { compact?: boolean }) {
  const { zone, slots } = useSlots();
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="zone-schedule" className="text-sm font-semibold text-navy">
          Show times in
        </label>
        <ZoneSelect id="zone-schedule" className="w-auto min-w-52" />
      </div>
      <ul className={`mt-5 grid gap-3 ${compact ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {(slots ?? site.weeklySlots.map((s) => ({ key: s.day + s.time, day: s.day, time: "…" }))).map((s) => (
          <li key={s.key}>
            <Link
              href="/book"
              className="group flex flex-col rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
            >
              <span className="text-sm font-semibold text-ink-soft">{s.day}</span>
              <span className="font-display text-2xl font-bold text-navy">{s.time}</span>
              <span className="text-xs text-ink-soft">{slots ? zoneLabel(zone) : " "} · Zoom or Meet</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
