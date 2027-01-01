import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { FOOTER_LINKS, HCD_NAME, HCD_URL, SITE_LEGAL_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Wordmark compact />
          <p className="mt-4 text-sm leading-6 text-muted">
            A Florida LLC that builds and operates small, practical online
            businesses. Based in Pensacola.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2027 {SITE_LEGAL_NAME}</p>
          <p>
            A sister company of{" "}
            <a
              href={HCD_URL}
              className="font-medium text-ink underline decoration-green/70 underline-offset-2 hover:text-green-dark"
              rel="noreferrer"
              target="_blank"
            >
              {HCD_NAME}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
