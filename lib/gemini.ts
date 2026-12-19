import { GoogleGenAI } from "@google/genai";

export const GEMINI_CHAT_MODEL = "gemini-helium";
export const GEMINI_LIVE_MODEL = "gemini-4-live";

const USER_AGENT_HEADER = { "User-Agent": "aistudio-build" };

function requireGeminiApiKey(): string {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets."
    );
  }
  return apiKey;
}

let cachedChatClient: GoogleGenAI | null = null;
let cachedTokenClient: GoogleGenAI | null = null;

export function getGeminiChatClient(): GoogleGenAI {
  const apiKey = requireGeminiApiKey();
  if (!cachedChatClient) {
    cachedChatClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: USER_AGENT_HEADER,
      },
    });
  }
  return cachedChatClient;
}

/**
 * Ephemeral auth tokens (`authTokens.create`) for browser Live API sessions
 * are supported on the v1alpha endpoint only in `@google/genai`.
 */
export function getGeminiTokenClient(): GoogleGenAI {
  const apiKey = requireGeminiApiKey();
  if (!cachedTokenClient) {
    cachedTokenClient = new GoogleGenAI({
      apiKey,
      apiVersion: "v1alpha",
      httpOptions: {
        headers: USER_AGENT_HEADER,
      },
    });
  }
  return cachedTokenClient;
}
