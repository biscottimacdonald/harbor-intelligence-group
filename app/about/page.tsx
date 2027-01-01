import type { Metadata } from "next";
import { HCD_NAME, HCD_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Harbor Intelligence Group, LLC is a founder-owned Florida company based in Pensacola.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
        About
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-navy">
        A founder-owned Florida company
      </h1>
      <div className="mt-6 space-y-5 text-base leading-7 text-slate">
        <p>
          Harbor Intelligence Group, LLC is a Florida limited liability company
          registered in January 2027. It is owned by Scott MacDonald and based in
          Pensacola, Florida.
        </p>
        <p>
          The company owns and operates a small family of independent websites.
          Scott is the founder and remains responsible for the company.
        </p>
        <p>
          Harbor Intelligence Group is a sister company to{" "}
          <a
            href={HCD_URL}
            className="font-medium text-navy underline decoration-navy/40 underline-offset-2 hover:text-slate"
            rel="noreferrer"
            target="_blank"
          >
            {HCD_NAME}
          </a>
          , Scott&apos;s cybersecurity consultancy.
        </p>
      </div>
    </main>
  );
}
