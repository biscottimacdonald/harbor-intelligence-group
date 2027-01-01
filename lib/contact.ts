import { Resend } from "resend";

export const INQUIRY_TYPES = [
  "partnership",
  "sponsorship",
  "general",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export type ContactInput = {
  name: string;
  email: string;
  company?: string;
  inquiryType: InquiryType;
  message: string;
  honeypot?: string;
};

export type ContactResult = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};

const INQUIRY_LABELS: Record<InquiryType, string> = {
  partnership: "Partnership",
  sponsorship: "Sponsorship",
  general: "General inquiry",
};

export function isInquiryType(value: string): value is InquiryType {
  return (INQUIRY_TYPES as readonly string[]).includes(value);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function contactConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY &&
      process.env.RESEND_FROM_EMAIL &&
      process.env.CONTACT_TO_EMAIL,
  );
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function submitContactInquiry(
  input: ContactInput,
): Promise<ContactResult> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const company = input.company?.trim() ?? "";
  const message = input.message.trim();
  const honeypot = input.honeypot?.trim() ?? "";

  if (honeypot) {
    return {
      ok: true,
      mode: contactConfigured() ? "live" : "preview",
      message: "Thanks. Your inquiry is in, and we will reply by email.",
    };
  }

  if (name.length < 2) {
    return {
      ok: false,
      mode: "preview",
      message: "Please enter your name.",
    };
  }

  if (!isValidEmail(email)) {
    return {
      ok: false,
      mode: "preview",
      message: "Please enter a valid email address.",
    };
  }

  if (message.length < 10) {
    return {
      ok: false,
      mode: "preview",
      message: "Please include a short message so we know how to help.",
    };
  }

  if (message.length > 5000) {
    return {
      ok: false,
      mode: "preview",
      message: "Please keep the message under 5,000 characters.",
    };
  }

  const label = INQUIRY_LABELS[input.inquiryType];

  if (!contactConfigured()) {
    console.info("[contact] preview inquiry accepted", {
      name,
      email,
      company: company || undefined,
      inquiryType: input.inquiryType,
      messageLength: message.length,
    });
    return {
      ok: true,
      mode: "preview",
      message:
        "Thanks. Your inquiry was received. Email delivery is not configured on this deployment yet, so this is a preview confirmation.",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM_EMAIL as string;
  const to = process.env.CONTACT_TO_EMAIL as string;

  const sendResult = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `[Harbor Intelligence Group] ${label} from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "—"}`,
      `Inquiry type: ${label}`,
      "",
      message,
    ].join("\n"),
    html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Company:</strong> ${escapeHtml(company || "—")}</p>
<p><strong>Inquiry type:</strong> ${escapeHtml(label)}</p>
<p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>`,
  });

  if (sendResult.error) {
    console.error("[contact] Resend send failed", sendResult.error);
    return {
      ok: false,
      mode: "live",
      message: "We could not send that message. Please try again shortly.",
    };
  }

  return {
    ok: true,
    mode: "live",
    message: "Thanks. Your inquiry is in, and we will reply by email.",
  };
}
