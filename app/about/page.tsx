import type { Metadata } from "next";
import { HCD_NAME, HCD_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Harbor Intelligence Group, LLC is a Pensacola, Florida company that builds and operates small AI-assisted online businesses.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
        About
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
        A holding and operating company for small online businesses
      </h1>
      <div className="mt-6 space-y-5 text-base leading-7 text-muted">
        <p>
          Harbor Intelligence Group, LLC is a Florida limited liability company
          registered in January 2027. It is owned by Scott MacDonald and based in
          Pensacola, Florida.
        </p>
        <p>
          The company builds and operates practical, niche online businesses.
          Each venture is meant to be useful on its own: a focused site, a clear
          audience, and operations that can stay lean with AI assistance and
          automation.
        </p>
        <p>
          Scott is the founder and the person accountable for the work. He
          reviews what ships, handles exceptions, and keeps a human in the loop
          when automation is doing routine tasks.
        </p>
        <h2 className="pt-2 font-display text-2xl font-bold text-ink">
          Security-first habits
        </h2>
        <p>
          Harbor Intelligence Group is a sister company to{" "}
          <a
            href={HCD_URL}
            className="font-medium text-ink underline decoration-green underline-offset-2 hover:text-green-dark"
            rel="noreferrer"
            target="_blank"
          >
            {HCD_NAME}
          </a>
          , Scott&apos;s cybersecurity consultancy. Security-first practices from
          that work inform how these ventures are built: careful handling of
          forms and credentials, least privilege for services, and no unnecessary
          collection of personal data.
        </p>
        <h2 className="pt-2 font-display text-2xl font-bold text-ink">
          What we will not overclaim
        </h2>
        <p>
          This site describes the company as it is today. We do not list clients,
          revenue, staff, or performance figures we cannot stand behind. When a
          new venture is ready, it will be added to the ventures page.
        </p>
      </div>
    </main>
  );
}
