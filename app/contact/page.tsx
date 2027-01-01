import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Partnership, sponsorship, and general inquiries for Harbor Intelligence Group, LLC.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
          Contact
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
          Partnership, sponsorship, or a general question
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          Use the form for partnership conversations, sponsorship interest on a
          venture site, or any other inquiry. We do not publish a phone number
          or street address on this site.
        </p>
      </div>
      <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
        <ContactForm />
      </div>
    </main>
  );
}
