import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-28 text-center">
      <p className="font-display text-7xl font-extrabold text-gold">♞</p>
      <h1 className="mt-4 font-display text-4xl font-extrabold">This square is empty</h1>
      <p className="mt-3 text-ink-soft">We couldn&apos;t find that page.</p>
      <Link href="/" className="btn-gold mt-8 px-6 py-3">Back to the home page</Link>
    </section>
  );
}
