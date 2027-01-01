export const SITE_NAME = "Harbor Intelligence Group";
export const SITE_LEGAL_NAME = "Harbor Intelligence Group, LLC";
export const SITE_TAGLINE =
  "Practical niche online businesses, built with AI and automation, with a human owner accountable for quality.";
export const SITE_DESCRIPTION =
  "Harbor Intelligence Group, LLC builds and operates small, useful online businesses powered by AI and automation. A Florida company based in Pensacola.";

export const HCD_URL = "https://harborcyberdefense.com";
export const HCD_NAME = "Harbor Cyber Defense";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const NAV_LINKS = [
  { href: "/ventures", label: "Ventures" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/ventures", label: "Ventures" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;
