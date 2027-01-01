import { Resend } from "resend";

export type ContactInput = {
  name: string;
  email: string;
  message: string;
  honeypot?: string;
};

export type ContactResult = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};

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
  const message = input.message.trim();
  const honeypot = input.honeypot?.trim() ?? "";

  if (honeypot) {
    return {
      ok: true,
      mode: contactConfigured() ? "live" : "preview",
      message: "Thanks. Your message is in, and we will reply by email.",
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
      message: "Please include a short message.",
    };
  }

  if (message.length > 5000) {
    return {
      ok: false,
      mode: "preview",
      message: "Please keep the message under 5,000 characters.",
    };
  }

  if (!contactConfigured()) {
    console.info("[contact] preview inquiry accepted", {
      name,
      email,
      messageLength: message.length,
    });
    return {
      ok: true,
      mode: "preview",
      message:
        "Thanks. Your message was received. Email delivery is not configured on this deployment yet, so this is a preview confirmation.",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM_EMAIL as string;
  const to = process.env.CONTACT_TO_EMAIL as string;

  const sendResult = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `[Harbor Intelligence Group] Message from ${name}`,
    text: [`Name: ${name}`, `Email: ${email}`, "", message].join("\n"),
    html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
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
    message: "Thanks. Your message is in, and we will reply by email.",
  };
}
