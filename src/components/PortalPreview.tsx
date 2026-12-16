import Link from "next/link";

export function LoginCard({ who }: { who: "Student" | "Parent" }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-7 shadow-lg">
      <h2 className="font-display text-3xl font-bold">{who} login</h2>
      <p className="mt-2 text-ink-soft">
        Logins are created for enrolled families after their first class. The online {who.toLowerCase()} area is opening soon.
      </p>
      <form className="mt-6 grid gap-4">
        <label className="grid gap-1.5 text-sm font-semibold">
          Email
          <input type="email" disabled className="field opacity-60" placeholder="parent@example.com" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Password
          <input type="password" disabled className="field opacity-60" />
        </label>
        <button type="button" disabled className="btn-navy cursor-not-allowed py-3 opacity-60">
          Log in (opening soon)
        </button>
      </form>
      <p className="mt-5 text-sm text-ink-soft">
        Not enrolled yet? <Link href="/book" className="font-semibold text-navy underline">Book a free demo</Link>.
      </p>
    </div>
  );
}

export function PreviewBadge() {
  return <span className="rounded-full bg-gold/25 px-3 py-1 text-xs font-bold uppercase tracking-wider">Preview · sample data</span>;
}

export function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col rounded-2xl border border-line bg-white p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{title}</p>
      <div className="mt-3 flex flex-1 flex-col">{children}</div>
    </div>
  );
}
