"use client";

import { FormEvent, useState } from "react";
import type { InquiryType } from "@/lib/contact";

const OPTIONS: { value: InquiryType; label: string }[] = [
  { value: "partnership", label: "Partnership" },
  { value: "sponsorship", label: "Sponsorship" },
  { value: "general", label: "General inquiry" },
];

type ApiResponse = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};

export function ContactForm() {
  const [status, setStatus] = useState<ApiResponse | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          company: String(data.get("company") ?? ""),
          inquiryType: String(data.get("inquiryType") ?? "general"),
          message: String(data.get("message") ?? ""),
          website: String(data.get("website") ?? ""),
        }),
      });
      const result = (await response.json()) as ApiResponse;
      setStatus(result);
      if (result.ok) form.reset();
    } catch {
      setStatus({
        ok: false,
        mode: "preview",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block text-sm font-medium text-ink">
        Name
        <input
          name="name"
          required
          autoComplete="name"
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 font-normal"
        />
      </label>
      <label className="block text-sm font-medium text-ink">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 font-normal"
        />
      </label>
      <label className="block text-sm font-medium text-ink">
        Company <span className="font-normal text-muted">(optional)</span>
        <input
          name="company"
          autoComplete="organization"
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 font-normal"
        />
      </label>
      <label className="block text-sm font-medium text-ink">
        Inquiry type
        <select
          name="inquiryType"
          defaultValue="partnership"
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 font-normal"
        >
          {OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-ink">
        Message
        <textarea
          name="message"
          required
          rows={6}
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 font-normal"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-black disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send inquiry"}
      </button>
      {status ? (
        <p
          className={`text-sm ${status.ok ? "text-green-dark" : "text-red-700"}`}
          role="status"
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
