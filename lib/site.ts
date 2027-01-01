export const SITE_NAME = "Harbor Intelligence Group";
export const SITE_LEGAL_NAME = "Harbor Intelligence Group, LLC";
export const SITE_TAGLINE =
  "A Florida-based company that owns and operates a small family of independent websites.";
export const SITE_DESCRIPTION =
  "Harbor Intelligence Group, LLC is a Florida-based holding company that owns and operates a small family of independent websites. Based in Pensacola.";

export const HCD_URL = "https://harborcyberdefense.com";
export const HCD_NAME = "Harbor Cyber Defense";
export const GSP_HUB_URL = "https://gsp-hub-theta.vercel.app";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;
