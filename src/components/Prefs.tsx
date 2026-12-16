"use client";

import { currencies, timeZones, type Currency } from "@/lib/site";
import { formatPrice } from "@/lib/format";
import { usePref } from "@/lib/usePref";

const guessCurrency = () => {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (tz === "Europe/London") return "GBP";
  return tz.startsWith("Europe/") ? "EUR" : "USD";
};

export const guessZone = () => {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  return timeZones.some((z) => z.id === tz) ? tz : tz || "America/New_York";
};

export function useCurrency() {
  const [cur, setCur] = usePref("currency", guessCurrency);
  return [(cur || "USD") as Currency, setCur, cur !== ""] as const;
}

export function useZone() {
  const [zone, setZone] = usePref("zone", guessZone);
  return [zone, setZone, zone !== ""] as const;
}

export function zoneLabel(id: string) {
  return timeZones.find((z) => z.id === id)?.label ?? id.split("/").pop()?.replace(/_/g, " ") ?? id;
}

export function CurrencySwitch({ light = false }: { light?: boolean }) {
  const [cur, setCur] = useCurrency();
  return (
    <div role="group" aria-label="Currency" className={`inline-flex rounded-xl p-1 ${light ? "bg-white/10" : "bg-white border border-line"}`}>
      {currencies.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-pressed={cur === c.id}
          onClick={() => setCur(c.id)}
          className={`rounded-lg px-3.5 py-1.5 text-sm font-bold transition ${
            cur === c.id ? "bg-navy text-white" : light ? "text-white/80 hover:text-white" : "text-navy/70 hover:text-navy"
          }`}
        >
          {c.symbol} {c.id}
        </button>
      ))}
    </div>
  );
}

export function Price({ prices, per, className = "" }: { prices: Record<Currency, number | null>; per?: string; className?: string }) {
  const [cur, , ready] = useCurrency();
  const value = formatPrice(prices[cur], cur);
  if (!ready) return <p className={className}>&nbsp;</p>;
  if (!value) return <p className={`${className} !text-xl`}>Price on request</p>;
  return (
    <p className={className}>
      {value}
      {per && <span className="ml-1 font-sans text-sm font-medium text-ink-soft">{per}</span>}
    </p>
  );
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
