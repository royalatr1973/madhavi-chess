"use client";

import { timeZones } from "@/lib/site";
import { usePref } from "@/lib/usePref";

export const guessZone = () => {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  return timeZones.some((z) => z.id === tz) ? tz : tz || "America/New_York";
};

export function useZone() {
  const [zone, setZone] = usePref("zone", guessZone);
  return [zone, setZone, zone !== ""] as const;
}

export function zoneLabel(id: string) {
  return timeZones.find((z) => z.id === id)?.label ?? id.split("/").pop()?.replace(/_/g, " ") ?? id;
}

export function ZoneSelect({ id = "zone", className = "" }: { id?: string; className?: string }) {
  const [zone, setZone, ready] = useZone();
  const known = timeZones.some((z) => z.id === zone);
  return (
    <select
      id={id}
      value={ready ? zone : ""}
      onChange={(e) => setZone(e.target.value)}
      className={`field ${className}`}
      aria-label="Your time zone"
    >
      {!ready && <option value="">Detecting…</option>}
      {ready && !known && <option value={zone}>{zoneLabel(zone)} (your device)</option>}
      {timeZones.map((z) => (
        <option key={z.id} value={z.id}>
          {z.label}
        </option>
      ))}
    </select>
  );
}
