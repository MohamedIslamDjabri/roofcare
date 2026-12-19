import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { siteData } from "@/Constants/data";
import {
  normalizeBookingDetails,
  validateAllBookingFields,
} from "@/lib/booking";
import {
  EmailConfigError,
  EmailDeliveryError,
  sendBookingEmails,
} from "@/lib/email";
import type { BookingChannel, BookingFieldKey } from "@/types";

export const runtime = "nodejs";

interface SubmitBookingBody {
  channel?: unknown;
  confirmed?: unknown;
  details?: unknown;
}

function generateBookingReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(6);
  let code = "";
  for (let i = 0; i < bytes.length; i += 1) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return `RC-${code}`;
}

export async function POST(req: NextRequest) {
  let body: SubmitBookingBody;
  try {
    body = (await req.json()) as SubmitBookingBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const channel: BookingChannel | null =
    body.channel === "chat" || body.channel === "voice" ? body.channel : null;
  if (!channel) {
    return NextResponse.json(
      { error: "Invalid booking channel. Expected 'chat' or 'voice'." },
      { status: 400 }
    );
  }

  if (body.confirmed !== true) {
    return NextResponse.json(
      { error: siteData.aiAssistant.booking.confirmationRequiredError },
      { status: 400 }
    );
  }

  if (!body.details || typeof body.details !== "object") {
    return NextResponse.json(
      { error: siteData.aiAssistant.booking.validationSummaryError },
      { status: 400 }
    );
  }

  const details = normalizeBookingDetails(
    body.details as Partial<Record<BookingFieldKey, unknown>>
  );

  const fieldErrors = validateAllBookingFields(details);
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        error: siteData.aiAssistant.booking.validationSummaryError,
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const reference = generateBookingReference();
  const submittedAt = new Date().toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/London",
  });

  try {
    const emailResult = await sendBookingEmails({
      reference,
      channel,
      submittedAt,
      details,
    });

    return NextResponse.json({
      ok: true,
      reference,
      channel,
      submittedAt,
      details,
      teamEmailSent: emailResult.teamEmailSent,
      customerEmailSent: emailResult.customerEmailSent,
    });
  } catch (error) {
    if (error instanceof EmailConfigError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    if (error instanceof EmailDeliveryError) {
      return NextResponse.json(
        { error: error.message, reference },
        { status: 502 }
      );
    }
    const message =
      error instanceof Error
        ? error.message
        : siteData.aiAssistant.booking.submitErrorFallback;
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
