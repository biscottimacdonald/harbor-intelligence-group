import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-navy">
        Page not found
      </h1>
      <p className="mt-4 text-base leading-7 text-slate">
        That URL is not on this site. Return home or visit the about page.
      </p>
      <div className="mt-6 flex gap-4">
        <Link href="/" className="text-sm font-semibold text-navy underline">
          Home
        </Link>
        <Link href="/about" className="text-sm font-semibold text-navy underline">
          About
        </Link>
      </div>
    </main>
  );
}
