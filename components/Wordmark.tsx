import Image from "next/image";
import Link from "next/link";

type WordmarkProps = {
  href?: string;
  compact?: boolean;
  onClick?: () => void;
};

export function Wordmark({ href = "/", compact = false, onClick }: WordmarkProps) {
  const content = (
    <>
      <Image
        src="/brand/harbor-shield.svg"
        alt=""
        width={compact ? 36 : 44}
        height={compact ? 49 : 60}
        className={
          compact
            ? "h-12 w-auto object-contain"
            : "h-14 w-auto object-contain sm:h-16"
        }
        preload
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight text-white ${
            compact ? "text-lg" : "text-xl sm:text-2xl"
          }`}
        >
          HARBOR
        </span>
        <span
          className={`mt-1 font-display font-semibold uppercase text-brass ${
            compact
              ? "text-[0.58rem] tracking-[0.18em]"
              : "text-[0.62rem] tracking-[0.2em] sm:text-[0.68rem]"
          }`}
        >
          Intelligence Group
        </span>
      </span>
    </>
  );

  if (!href) {
    return <span className="flex min-w-0 items-center gap-2.5">{content}</span>;
  }

  return (
    <Link
      href={href}
      className="flex min-w-0 items-center gap-2.5"
      onClick={onClick}
      aria-label="Harbor Intelligence Group home"
    >
      {content}
    </Link>
  );
}
