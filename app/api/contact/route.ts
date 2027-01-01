import { NextResponse } from "next/server";
import { submitContactInquiry } from "@/lib/contact";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mode: "preview", message: "Invalid request body." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, mode: "preview", message: "Invalid request body." },
      { status: 400 },
    );
  }

  const record = body as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name : "";
  const email = typeof record.email === "string" ? record.email : "";
  const message = typeof record.message === "string" ? record.message : "";
  const honeypot = typeof record.website === "string" ? record.website : "";

  const result = await submitContactInquiry({
    name,
    email,
    message,
    honeypot,
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
