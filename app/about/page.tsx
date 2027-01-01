import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "The company owns and operates a small family of independent websites.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
        About
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-navy">
        A Florida owned company
      </h1>
      <p className="mt-6 text-base leading-7 text-slate">
        The company owns and operates a small family of independent websites.
      </p>
    </main>
  );
}
