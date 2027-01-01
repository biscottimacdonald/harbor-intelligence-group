import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-ink">
        Page not found
      </h1>
      <p className="mt-4 text-base leading-7 text-muted">
        That URL is not on this site. Return home or browse the ventures page.
      </p>
      <div className="mt-6 flex gap-4">
        <Link href="/" className="text-sm font-semibold text-ink underline">
          Home
        </Link>
        <Link
          href="/ventures"
          className="text-sm font-semibold text-ink underline"
        >
          Ventures
        </Link>
      </div>
    </main>
  );
}
