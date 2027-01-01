import type { Venture } from "@/content/ventures";

export function VentureCard({ venture }: { venture: Venture }) {
  const isLive = venture.status === "live" && Boolean(venture.href);

  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-white p-6 shadow-sm">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.16em] ${
          isLive ? "text-green-dark" : "text-taupe"
        }`}
      >
        {isLive ? "Live venture" : "Next venture - in development"}
      </p>
      <h3 className="mt-3 font-display text-2xl font-bold text-ink">
        {venture.name}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted">{venture.summary}</p>
      {isLive ? (
        <a
          href={venture.href}
          className="mt-5 inline-flex text-sm font-semibold text-ink underline decoration-green underline-offset-4 hover:text-green-dark"
          rel="noreferrer"
          target="_blank"
        >
          Visit {venture.name}
        </a>
      ) : (
        <p className="mt-5 text-sm text-taupe">Not yet public</p>
      )}
    </article>
  );
}
