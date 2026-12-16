import { faqs } from "@/lib/site";

export function Faq() {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-cream text-lg transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
