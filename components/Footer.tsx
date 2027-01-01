import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { FOOTER_LINKS, SITE_LEGAL_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-lightslate">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <Wordmark compact />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-lightslate hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-4 text-sm text-lightslate sm:px-6">
          <p>© 2027 {SITE_LEGAL_NAME}</p>
        </div>
      </div>
    </footer>
  );
}
