"use client";

import { FormEvent, useState } from "react";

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
      <label className="block text-sm font-medium text-navy">
        Name
        <input
          name="name"
          required
          autoComplete="name"
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 font-normal text-navy"
        />
      </label>
      <label className="block text-sm font-medium text-navy">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 font-normal text-navy"
        />
      </label>
      <label className="block text-sm font-medium text-navy">
        Message
        <textarea
          name="message"
          required
          rows={6}
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 font-normal text-navy"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy/90 disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send message"}
      </button>
      {status ? (
        <p
          className={`text-sm ${status.ok ? "text-navy" : "text-red-700"}`}
          role="status"
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
