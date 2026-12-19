import { NextRequest, NextResponse } from "next/server";
import { siteData } from "@/Constants/data";
import {
  BOOKING_FIELD_KEYS,
  getTodayIsoDate,
  isBookingComplete,
  mergeBookingUpdates,
  normalizeBookingDetails,
  validateAllBookingFields,
} from "@/lib/booking";
import { GEMINI_CHAT_MODEL, getGeminiChatClient } from "@/lib/gemini";
import type { BookingDetails, BookingFieldKey } from "@/types";

export const runtime = "nodejs";

interface IncomingMessage {
  role: "user" | "assistant";
  text: string;
}

interface ChatRequestBody {
  messages?: unknown;
  currentDetails?: unknown;
}

interface StructuredModelResponse {
  reply: string;
  extractedFields?: Partial<Record<BookingFieldKey, string>>;
}

const MAX_MESSAGES = 30;
const MAX_MESSAGE_LENGTH = 2000;

function parseMessages(raw: unknown): IncomingMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const bounded = raw.slice(-MAX_MESSAGES);
  const parsed: IncomingMessage[] = [];

  for (const item of bounded) {
    if (!item || typeof item !== "object") return null;
    const candidate = item as { role?: unknown; text?: unknown };
    if (candidate.role !== "user" && candidate.role !== "assistant") {
      return null;
    }
    if (typeof candidate.text !== "string") return null;
    const trimmed = candidate.text.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!trimmed) continue;
    parsed.push({ role: candidate.role, text: trimmed });
  }

  return parsed.length > 0 ? parsed : null;
}

function buildSystemInstruction(currentDetails: BookingDetails): string {
  const missingKeys = BOOKING_FIELD_KEYS.filter(
    (key) => !currentDetails[key].trim()
  );
  const capturedSummary = BOOKING_FIELD_KEYS.filter((key) =>
    Boolean(currentDetails[key].trim())
  )
    .map((key) => `- ${key}: ${currentDetails[key]}`)
    .join("\n");

  return [
    siteData.aiAssistant.prompts.chatSystemInstruction,
    "",
    `TODAY'S DATE: ${getTodayIsoDate()} (Europe/London context)`,
    "",
    "CURRENTLY CAPTURED BOOKING FIELDS:",
    capturedSummary || "(None captured yet)",
    "",
    `STILL MISSING FIELDS: ${missingKeys.length > 0 ? missingKeys.join(", ") : "NONE — all 11 fields captured!"}`,
  ].join("\n");
}

function buildResponseSchema() {
  const fieldProps: Record<string, { type: string; description: string }> = {
    name: { type: "string", description: "Customer's full name if stated." },
    phone: { type: "string", description: "Customer's phone number if stated." },
    email: { type: "string", description: "Customer's email address if stated." },
    address: {
      type: "string",
      description: "Property street address (house number/name and street) if stated.",
    },
    postcode: { type: "string", description: "UK property postcode if stated." },
    service: {
      type: "string",
      description: `Exact matching service name from: ${siteData.contact.form.serviceOptions.join(", ")}`,
    },
    propertyType: {
      type: "string",
      description: `Exact matching property type from: ${siteData.aiAssistant.booking.propertyTypeOptions.join(", ")}`,
    },
    problemDescription: {
      type: "string",
      description: "Summary of the roofing problem or work requested if stated.",
    },
    urgency: {
      type: "string",
      description: `Exact matching urgency level from: ${siteData.aiAssistant.booking.urgencyOptions.join(", ")}`,
    },
    preferredDate: {
      type: "string",
      description:
        "Preferred inspection date. Format as YYYY-MM-DD when unambiguous using today's date.",
    },
    preferredTime: {
      type: "string",
      description: `Preferred time window from: ${siteData.aiAssistant.booking.preferredTimeOptions.join(", ")} (or exact requested time).`,
    },
  };

  return {
    type: "object",
    properties: {
      reply: {
        type: "string",
        description:
          "Concise, helpful, natural British English reply to the customer.",
      },
      extractedFields: {
        type: "object",
        description:
          "ONLY include booking fields that the customer explicitly provided or updated in this conversation. Leave unknown fields omitted.",
        properties: fieldProps,
      },
    },
    required: ["reply", "extractedFields"],
  };
}

function getHttpStatusForError(error: unknown): number {
  const err = error as { status?: number; message?: string };
  if (err?.message?.includes("GEMINI_API_KEY is not configured")) return 503;
  if (typeof err?.status === "number" && err.status >= 400 && err.status < 600) {
    return err.status;
  }
  return 502;
}

export async function POST(req: NextRequest) {
  let body: ChatRequestBody;
  try {
    body = (await req.json()) as ChatRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const messages = parseMessages(body.messages);
  if (!messages) {
    return NextResponse.json(
      { error: "Please provide at least one message." },
      { status: 400 }
    );
  }

  const lastMessage = messages[messages.length - 1];
  if (lastMessage.role !== "user") {
    return NextResponse.json(
      { error: "The last message must come from the user." },
      { status: 400 }
    );
  }

  const rawDetails =
    body.currentDetails && typeof body.currentDetails === "object"
      ? (body.currentDetails as Partial<Record<BookingFieldKey, unknown>>)
      : {};
  const currentDetails = normalizeBookingDetails(rawDetails);

  try {
    const ai = getGeminiChatClient();

    const inputSteps = messages.map((msg) => ({
      type: msg.role === "user" ? ("user_input" as const) : ("model_output" as const),
      content: [{ type: "text" as const, text: msg.text }],
    }));

    const interaction = await ai.interactions.create({
      model: GEMINI_CHAT_MODEL,
      system_instruction: buildSystemInstruction(currentDetails),
      input: inputSteps,
      store: false,
      generation_config: { thinking_level: "low" },
      response_format: buildResponseSchema(),
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      return NextResponse.json(
        { error: "The AI assistant returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    let parsedResponse: StructuredModelResponse;
    try {
      parsedResponse = JSON.parse(rawText) as StructuredModelResponse;
    } catch {
      return NextResponse.json(
        {
          error:
            "The AI assistant returned an unexpected response format. Please retry your message.",
        },
        { status: 502 }
      );
    }

    if (typeof parsedResponse.reply !== "string" || !parsedResponse.reply.trim()) {
      return NextResponse.json(
        { error: "The AI assistant response did not include reply text." },
        { status: 502 }
      );
    }

    const extracted =
      parsedResponse.extractedFields &&
      typeof parsedResponse.extractedFields === "object"
        ? (parsedResponse.extractedFields as Partial<Record<string, unknown>>)
        : {};

    const mergedDetails = mergeBookingUpdates(currentDetails, extracted);
    const fieldErrors = validateAllBookingFields(mergedDetails);
    const missingFields = Object.keys(fieldErrors) as BookingFieldKey[];
    const readyForConfirmation = isBookingComplete(mergedDetails);

    return NextResponse.json({
      reply: parsedResponse.reply.trim(),
      details: mergedDetails,
      missingFields,
      readyForConfirmation,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : siteData.aiAssistant.chat.errorFallback;
    const status = getHttpStatusForError(error);
    return NextResponse.json({ error: message }, { status });
  }
}
