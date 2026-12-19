import { Modality, Type, type LiveConnectConfig } from "@google/genai";
import { siteData } from "@/Constants/data";

export const UPDATE_BOOKING_TOOL_NAME = "update_booking_details";

export function buildVoiceLiveConfig(systemInstruction: string): LiveConnectConfig {
  return {
    responseModalities: [Modality.AUDIO],
    speechConfig: {
      voiceConfig: {
        prebuiltVoiceConfig: {
          voiceName: siteData.aiAssistant.prompts.voiceName,
        },
      },
    },
    inputAudioTranscription: {},
    outputAudioTranscription: {},
    systemInstruction,
    tools: [
      {
        functionDeclarations: [
          {
            name: UPDATE_BOOKING_TOOL_NAME,
            description:
              "Record or update any roofing inspection booking details provided by the caller during this voice call.",
            parameters: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Caller's full name." },
                phone: {
                  type: Type.STRING,
                  description: "Caller's contact phone number.",
                },
                email: { type: Type.STRING, description: "Caller's email address." },
                address: {
                  type: Type.STRING,
                  description:
                    "Property street address (house number/name and street).",
                },
                postcode: { type: Type.STRING, description: "UK property postcode." },
                service: {
                  type: Type.STRING,
                  description: `Exact matching service name from: ${siteData.contact.form.serviceOptions.join(", ")}`,
                },
                propertyType: {
                  type: Type.STRING,
                  description: `Exact matching property type from: ${siteData.aiAssistant.booking.propertyTypeOptions.join(", ")}`,
                },
                problemDescription: {
                  type: Type.STRING,
                  description: "Description of the roofing problem or project.",
                },
                urgency: {
                  type: Type.STRING,
                  description: `Exact matching urgency level from: ${siteData.aiAssistant.booking.urgencyOptions.join(", ")}`,
                },
                preferredDate: {
                  type: Type.STRING,
                  description:
                    "Preferred inspection date (YYYY-MM-DD when unambiguous).",
                },
                preferredTime: {
                  type: Type.STRING,
                  description: `Preferred inspection time window from: ${siteData.aiAssistant.booking.preferredTimeOptions.join(", ")} (or exact time).`,
                },
                readyForConfirmation: {
                  type: Type.BOOLEAN,
                  description:
                    "Set true only after all 11 booking fields have been collected and read back to the caller.",
                },
              },
            },
          },
        ],
      },
    ],
  };
}
