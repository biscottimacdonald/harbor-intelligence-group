import Image from "next/image";
import Link from "next/link";
import { VentureCard } from "@/components/VentureCard";
import { getFeaturedVentures } from "@/content/ventures";

const STEPS = [
  {
    title: "Research a niche",
    body: "Start with a real audience and a specific problem worth solving, then decide whether a small site can help.",
  },
  {
    title: "Build a lean, useful site",
    body: "Ship a focused resource: clear pages, honest copy, and only the features the niche actually needs.",
  },
  {
    title: "Automate the routine work",
    body: "Use AI and automation for repetitive publishing, intake, and operations so the site can stay current.",
  },
  {
    title: "Keep a human in the loop",
    body: "A named owner reviews quality, handles exceptions, and remains accountable for what goes live.",
  },
];

export default function HomePage() {
  const featured = getFeaturedVentures();

  return (
    <main>
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
              Harbor Intelligence Group, LLC
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Practical niche online businesses, with a human owner accountable
              for quality.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              We build and operate small online businesses powered by AI and
              automation. The work stays useful, specific, and reviewable. Tools
              handle the routine; a person remains responsible for the result.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/ventures"
                className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-black"
              >
                See our ventures
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border border-line bg-offwhite px-5 py-2.5 text-sm font-semibold text-ink hover:border-taupe"
              >
                Partnership inquiries
              </Link>
            </div>
          </div>
          <aside className="rounded-2xl border border-line bg-offwhite p-6">
            <div className="mb-5 flex justify-center">
              <Image
                src="/brand/harbor-shield.svg"
                alt="Harbor Intelligence Group shield"
                width={92}
                height={125}
                className="h-28 w-auto object-contain"
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-taupe">
              How we operate
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              <li>Small, focused sites rather than broad platforms.</li>
              <li>AI and automation for routine work, not unattended publishing.</li>
              <li>Security-minded habits informed by sister company practice.</li>
              <li>Clear ownership: one accountable operator.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
          How we work
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-ink">
          A simple operating loop
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {STEPS.map((step, index) => (
            <article
              key={step.title}
              className="rounded-xl border border-line bg-white p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-taupe">
                Step {index + 1}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
                Featured ventures
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink">
                What we are operating now
              </h2>
            </div>
            <Link
              href="/ventures"
              className="text-sm font-semibold text-ink underline decoration-green underline-offset-4"
            >
              View all ventures
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {featured.map((venture) => (
              <VentureCard key={venture.slug} venture={venture} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl bg-ink px-6 py-10 text-white sm:px-10">
          <h2 className="font-display text-3xl font-bold">
            Partnership and sponsorship inquiries
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/80 sm:text-base">
            If you want to discuss a partnership, a sponsorship on one of the
            venture sites, or a general question about Harbor Intelligence Group,
            send a note. We read every inquiry.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-md bg-green px-5 py-2.5 text-sm font-semibold text-ink hover:bg-green-dark hover:text-white"
          >
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
