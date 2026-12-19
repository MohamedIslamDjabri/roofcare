import { NextRequest, NextResponse } from "next/server";
import { siteData } from "@/Constants/data";
import {
  BOOKING_FIELD_KEYS,
  getTodayIsoDate,
  normalizeBookingDetails,
} from "@/lib/booking";
import { GEMINI_LIVE_MODEL, getGeminiTokenClient } from "@/lib/gemini";
import { buildVoiceLiveConfig } from "@/lib/live-config";
import type { BookingDetails, BookingFieldKey } from "@/types";

export const runtime = "nodejs";

function buildVoiceSystemInstruction(initialDetails: BookingDetails): string {
  const captured = BOOKING_FIELD_KEYS.filter((key) =>
    Boolean(initialDetails[key].trim())
  )
    .map((key) => `- ${key}: ${initialDetails[key]}`)
    .join("\n");

  return [
    siteData.aiAssistant.prompts.voiceSystemInstruction,
    "",
    `TODAY'S DATE: ${getTodayIsoDate()} (Europe/London context)`,
    "",
    "ALREADY CAPTURED DETAILS:",
    captured || "(None captured yet)",
  ].join("\n");
}

export async function POST(req: NextRequest) {
  let rawDetails: Partial<Record<BookingFieldKey, unknown>> = {};
  try {
    const body = (await req.json()) as { currentDetails?: unknown };
    if (body?.currentDetails && typeof body.currentDetails === "object") {
      rawDetails = body.currentDetails as Partial<Record<BookingFieldKey, unknown>>;
    }
  } catch {
    // Empty body is valid for a fresh call.
  }

  const initialDetails = normalizeBookingDetails(rawDetails);
  const systemInstruction = buildVoiceSystemInstruction(initialDetails);
  const liveConfig = buildVoiceLiveConfig(systemInstruction);

  try {
    const tokenClient = getGeminiTokenClient();
    const now = Date.now();
    const expireTime = new Date(now + 15 * 60_000).toISOString();
    const newSessionExpireTime = new Date(now + 60_000).toISOString();

    const token = await tokenClient.authTokens.create({
      config: {
        uses: 1,
        newSessionExpireTime,
        expireTime,
        liveConnectConstraints: {
          model: `models/${GEMINI_LIVE_MODEL}`,
          config: liveConfig,
        },
      },
    });

    if (!token?.name) {
      return NextResponse.json(
        { error: "Failed to mint a live voice session token." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      token: token.name,
      model: GEMINI_LIVE_MODEL,
      voiceName: siteData.aiAssistant.prompts.voiceName,
      systemInstruction,
      expireTime,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : siteData.aiAssistant.voice.connectionErrorFallback;
    const status = message.includes("GEMINI_API_KEY is not configured")
      ? 503
      : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
