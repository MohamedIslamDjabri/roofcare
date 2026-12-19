import { NextRequest, NextResponse } from "next/server";
import { appendFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { buildWhatsAppUrl, siteData } from "@/Constants/data";

interface EnquiryPayload {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  service?: unknown;
  area?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(req: NextRequest) {
  let body: EnquiryPayload;
  try {
    body = (await req.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: siteData.contact.form.errorBannerFallback },
      { status: 400 }
    );
  }

  const name = cleanString(body.name, 120);
  const phone = cleanString(body.phone, 40);
  const email = cleanString(body.email, 160);
  const service = cleanString(body.service, 100);
  const rawArea = cleanString(body.area, 60);
  const message = cleanString(body.message, 2000);

  const area = siteData.contact.form.fields.area.options.includes(rawArea)
    ? rawArea
    : siteData.contact.form.fields.area.options[0];

  const f = siteData.contact.form.fields;
  const fieldErrors: Record<string, string> = {};

  if (!name) {
    fieldErrors.name = f.name.errorRequired;
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (!phone) {
    fieldErrors.phone = f.phone.errorRequired;
  } else if (phoneDigits.length < 7) {
    fieldErrors.phone = f.phone.errorInvalid;
  }

  if (email && !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = f.email.errorInvalid;
  }

  if (!service || !siteData.contact.form.serviceOptions.includes(service)) {
    fieldErrors.service = f.service.errorRequired;
  }

  if (!message) {
    fieldErrors.message = f.message.errorRequired;
  } else if (message.length < 10) {
    fieldErrors.message = f.message.errorShort;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: siteData.contact.form.validationErrorSummary,
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const reference = `RC-${randomBytes(3).toString("hex").toUpperCase()}`;
  const record = {
    reference,
    timestamp: new Date().toISOString(),
    name,
    phone,
    email: email || null,
    service,
    area,
    message,
  };

  try {
    await appendFile(
      "/tmp/roofcare-enquiries.jsonl",
      `${JSON.stringify(record)}\n`,
      "utf8"
    );
  } catch (err) {
    console.error("Failed to persist enquiry log:", err);
    return NextResponse.json(
      {
        ok: false,
        error: siteData.contact.form.errorBannerFallback,
      },
      { status: 500 }
    );
  }

  const whatsappSummary = [
    `Hello ${siteData.company.name} (Ref: ${reference})`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    `Service: ${service}`,
    `Area: ${area}`,
    `Enquiry: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  return NextResponse.json({
    ok: true,
    reference,
    whatsappUrl: buildWhatsAppUrl(whatsappSummary),
  });
}
