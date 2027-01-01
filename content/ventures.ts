export type VentureStatus = "live" | "in-development";

export type Venture = {
  slug: string;
  name: string;
  status: VentureStatus;
  summary: string;
  href?: string;
  featured?: boolean;
};

export const ventures: Venture[] = [
  {
    slug: "gsp-hub",
    name: "The GSP Hub",
    status: "live",
    featured: true,
    href: "https://gsp-hub-theta.vercel.app",
    summary:
      "A resource site for German Shorthaired Pointer owners: breeders and rescues, trainers and clubs, events, gear, practical guides, a newsletter, and merch.",
  },
  {
    slug: "next-venture-1",
    name: "Next venture",
    status: "in-development",
    summary:
      "A future niche site is in research. Details will be published here when the venture is ready to share.",
  },
  {
    slug: "next-venture-2",
    name: "Next venture",
    status: "in-development",
    summary:
      "Another small online business is in early planning. This card is a placeholder until there is a real project to list.",
  },
];

export function getFeaturedVentures(): Venture[] {
  return ventures.filter((venture) => venture.featured || venture.status === "live");
}
