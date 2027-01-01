import { NextResponse } from "next/server";
import { isInquiryType, submitContactInquiry } from "@/lib/contact";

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
  const company = typeof record.company === "string" ? record.company : "";
  const message = typeof record.message === "string" ? record.message : "";
  const honeypot = typeof record.website === "string" ? record.website : "";
  const inquiryTypeRaw =
    typeof record.inquiryType === "string" ? record.inquiryType : "general";

  if (!isInquiryType(inquiryTypeRaw)) {
    return NextResponse.json(
      { ok: false, mode: "preview", message: "Unknown inquiry type." },
      { status: 400 },
    );
  }

  const result = await submitContactInquiry({
    name,
    email,
    company,
    inquiryType: inquiryTypeRaw,
    message,
    honeypot,
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
