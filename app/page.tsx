import Image from "next/image";
import Link from "next/link";
import { GSP_HUB_URL } from "@/lib/site";

export default function HomePage() {
  return (
    <main>
      <section className="bg-navy text-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
          <Image
            src="/brand/harbor-shield.svg"
            alt="Harbor Intelligence Group shield"
            width={92}
            height={125}
            className="h-28 w-auto object-contain sm:h-32"
            preload
          />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
            Harbor Intelligence Group, LLC
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Harbor Intelligence Group
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-lightslate sm:text-lg">
            Harbor Intelligence Group, LLC is a Florida-based company that owns
            and operates a small family of independent websites.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-md bg-brass px-5 py-2.5 text-sm font-semibold text-navy hover:bg-brass/90"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-lightslate px-5 py-2.5 text-sm font-semibold text-white hover:border-white"
            >
              Contact
            </Link>
          </div>
          <p className="mt-10 text-sm text-lightslate">
            One of our sites is{" "}
            <a
              href={GSP_HUB_URL}
              className="font-medium text-brass underline decoration-brass/70 underline-offset-2 hover:text-white"
              rel="noreferrer"
              target="_blank"
            >
              The GSP Hub
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
