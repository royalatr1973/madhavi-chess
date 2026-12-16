const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Minutes that `timeZone` is ahead of UTC at the instant `date`. */
function offsetMinutes(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return Math.round((asUtc - date.getTime()) / 60000);
}

/** The next real instant of a weekly slot ("Monday", "17:00") written in `sourceZone`, after `now`. */
export function nextSlotInstant(day: string, time: string, sourceZone: string, now: Date) {
  const [h, m] = time.split(":").map(Number);
  const target = DAYS.indexOf(day);
  for (let add = 0; add < 8; add++) {
    const d = new Date(now.getTime() + add * 86400000);
    // Calendar date in the source zone.
    const local = new Date(d.getTime() + offsetMinutes(d, sourceZone) * 60000);
    if (local.getUTCDay() !== target) continue;
    const guess = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate(), h, m);
    let instant = new Date(guess - offsetMinutes(new Date(guess), sourceZone) * 60000);
    instant = new Date(guess - offsetMinutes(instant, sourceZone) * 60000);
    if (instant > now) return instant;
  }
  return null;
}

export function formatSlot(instant: Date, timeZone: string) {
  const day = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "long" }).format(instant);
  const time = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }).format(instant);
  return { day, time };
}
