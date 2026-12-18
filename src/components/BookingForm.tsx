"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { useSlots } from "./Schedule";
import { ZoneSelect, zoneLabel } from "./Prefs";

export function BookingForm() {
  const { zone, slots } = useSlots();
  const [sent, setSent] = useState<"email" | "whatsapp" | null>(null);
  const { email, whatsapp } = site.contact;
  const canSend = Boolean(email || whatsapp);

  const compose = (form: HTMLFormElement) => {
    const d = new FormData(form);
    const picked = d.getAll("slots").join(", ") || "Any time";
    return [
      `Free demo class request – ${site.name}`,
      "",
      `Parent: ${d.get("parent")}`,
      `Email: ${d.get("email")}`,
      `Child's first name: ${d.get("child")}`,
      `Child's age: ${d.get("age")}`,
      `Chess experience: ${d.get("experience")}`,
      `Country: ${d.get("country")}`,
      `Time zone: ${zoneLabel(zone)}`,
      `Preferred times: ${picked}`,
      d.get("message") ? `Message: ${d.get("message")}` : "",
    ]
      .filter((l) => l !== "")
      .join("\n");
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = compose(e.currentTarget);
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (via === "whatsapp" && whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setSent("whatsapp");
    } else if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Free demo class – ${site.name}`)}&body=${encodeURIComponent(text)}`;
      setSent("email");
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Parent&apos;s name
          <input name="parent" required autoComplete="name" className="field" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Parent&apos;s email
          <input name="email" type="email" required autoComplete="email" className="field" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Child&apos;s first name
          <input name="child" required className="field" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Child&apos;s age
          <select name="age" required className="field" defaultValue="">
            <option value="" disabled>Choose</option>
            {[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Chess experience
          <select name="experience" className="field" defaultValue="New to chess">
            <option>New to chess</option>
            <option>Knows how the pieces move</option>
            <option>Plays full games</option>
            <option>Plays in tournaments</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Country
          <input name="country" required autoComplete="country-name" className="field" />
        </label>
      </div>
      <div className="grid gap-1.5 text-sm font-semibold">
        <label htmlFor="zone-form">Your time zone</label>
        <ZoneSelect id="zone-form" />
      </div>
      <fieldset className="grid gap-2">
        <legend className="mb-1.5 text-sm font-semibold">Times that suit you (pick any)</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(slots ?? []).map((s) => (
            <label key={s.key} className="flex cursor-pointer items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm has-[:checked]:border-navy has-[:checked]:bg-cream">
              <input type="checkbox" name="slots" value={`${s.day} ${s.time}`} className="accent-navy" />
              <span>
                <b>{s.day.slice(0, 3)}</b> {s.time}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="grid gap-1.5 text-sm font-semibold">
        Anything we should know? <span className="font-normal text-ink-soft">(optional)</span>
        <textarea name="message" rows={3} className="field" />
      </label>
      <p className="text-xs leading-relaxed text-ink-soft">
        We only ask for your child&apos;s first name and age. Your details are used to arrange the class and nothing else.
      </p>
      {canSend ? (
        <div className="flex flex-wrap gap-3">
          {email && (
            <button type="submit" value="email" className="btn-gold px-6 py-3.5">
              Send request by email
            </button>
          )}
          {whatsapp && (
            <button type="submit" value="whatsapp" className="btn-navy px-6 py-3.5">
              Send on WhatsApp
            </button>
          )}
        </div>
      ) : (
        <p className="rounded-xl bg-cream p-4 text-sm font-medium text-navy">
          Online booking opens very soon. Contact details are being added.
        </p>
      )}
      {sent && (
        <p role="status" className="text-sm font-semibold text-emerald-700">
          Your {sent === "email" ? "email app" : "WhatsApp"} should now open with your request filled in. Press send there to finish.
        </p>
      )}
    </form>
  );
}
