import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Basic terms notes for the Harbor Intelligence Group website.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
        Terms
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
        Terms
      </h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-muted">
        <p>
          This is a basic placeholder notice for the Harbor Intelligence Group,
          LLC website. It is not a complete set of terms of use.
        </p>
        <p>
          The site is provided for general information about the company and its
          ventures. Content may change as projects launch or evolve.
        </p>
        <p>
          Links to other sites, including venture sites and Harbor Cyber Defense,
          are provided for convenience. Those sites have their own practices.
        </p>
        <p>
          A fuller terms page can replace this one later. Until then, treat this
          text as a simple notice, not legal advice.
        </p>
      </div>
    </main>
  );
}
