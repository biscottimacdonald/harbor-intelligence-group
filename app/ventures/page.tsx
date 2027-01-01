import type { Metadata } from "next";
import { VentureCard } from "@/components/VentureCard";
import { ventures } from "@/content/ventures";

export const metadata: Metadata = {
  title: "Ventures",
  description:
    "Current and upcoming online businesses operated by Harbor Intelligence Group, LLC.",
};

export default function VenturesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
        Ventures
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
        Small sites with a clear job
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Harbor Intelligence Group operates niche online businesses. Live projects
        are listed with a public link. Future work stays labeled as in
        development until it is ready.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {ventures.map((venture) => (
          <VentureCard key={venture.slug} venture={venture} />
        ))}
      </div>
    </main>
  );
}
