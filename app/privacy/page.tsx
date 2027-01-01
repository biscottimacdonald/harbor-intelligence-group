import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Basic privacy notes for the Harbor Intelligence Group website.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
        Privacy
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
        Privacy
      </h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-muted">
        <p>
          This is a basic placeholder notice for the Harbor Intelligence Group,
          LLC website. It is not a complete privacy policy.
        </p>
        <p>
          If you use the contact form, we receive the name, email address,
          optional company name, inquiry type, and message you submit. We use
          that information to reply to your inquiry.
        </p>
        <p>
          The site may use Vercel Analytics to understand aggregate traffic. We
          do not sell contact-form submissions.
        </p>
        <p>
          A fuller policy can replace this page later. Until then, treat this
          text as a simple description of current practice, not legal advice.
        </p>
      </div>
    </main>
  );
}
