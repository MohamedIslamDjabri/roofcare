import { siteData } from "@/Constants/data";
import type { BookingDetails, BookingFieldKey } from "@/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UK_POSTCODE_PATTERN = /^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/;

export const BOOKING_FIELD_KEYS: readonly BookingFieldKey[] = [
  "name",
  "phone",
  "email",
  "address",
  "postcode",
  "service",
  "propertyType",
  "problemDescription",
  "urgency",
  "preferredDate",
  "preferredTime",
] as const;

export function createEmptyBooking(): BookingDetails {
  return {
    name: "",
    phone: "",
    email: "",
    address: "",
    postcode: "",
    service: "",
    propertyType: "",
    problemDescription: "",
    urgency: "",
    preferredDate: "",
    preferredTime: "",
  };
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatBookingDate(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const parsed = new Date(`${trimmed}T12:00:00`);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }
  }
  return trimmed;
}

export function sanitizeFieldValue(field: BookingFieldKey, raw: unknown): string {
  if (typeof raw !== "string") return "";
  const cleaned = raw.replace(/\s+/g, " ").trim();
  const maxLength = field === "problemDescription" ? 2000 : field === "address" ? 300 : 180;
  const bounded = cleaned.slice(0, maxLength);
  if (field === "postcode") {
    return bounded.toUpperCase();
  }
  return bounded;
}

export function normalizeBookingDetails(input: Partial<Record<BookingFieldKey, unknown>>): BookingDetails {
  const result = createEmptyBooking();
  for (const key of BOOKING_FIELD_KEYS) {
    result[key] = sanitizeFieldValue(key, input[key]);
  }
  return result;
}

export function mergeBookingUpdates(
  current: BookingDetails,
  updates: Partial<Record<string, unknown>>
): BookingDetails {
  const next: BookingDetails = { ...current };
  for (const key of BOOKING_FIELD_KEYS) {
    if (Object.prototype.hasOwnProperty.call(updates, key)) {
      const value = sanitizeFieldValue(key, updates[key]);
      if (value) {
        next[key] = value;
      }
    }
  }
  return next;
}

export function validateBookingField(
  field: BookingFieldKey,
  rawValue: string
): string | null {
  const config = siteData.aiAssistant.booking.fieldOrder.find(
    (item) => item.key === field
  );
  if (!config) return null;

  const value = rawValue.trim();
  if (!value) {
    return config.errorRequired;
  }

  switch (field) {
    case "phone": {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        return config.errorInvalid ?? config.errorRequired;
      }
      return null;
    }
    case "email": {
      if (!EMAIL_PATTERN.test(value) || value.length > 180) {
        return config.errorInvalid ?? config.errorRequired;
      }
      return null;
    }
    case "address": {
      if (value.length < 5) {
        return config.errorInvalid ?? config.errorRequired;
      }
      return null;
    }
    case "postcode": {
      const compact = value.replace(/\s/g, "");
      if (!UK_POSTCODE_PATTERN.test(value) || compact.length < 4 || compact.length > 8) {
        return config.errorInvalid ?? config.errorRequired;
      }
      return null;
    }
    case "problemDescription": {
      if (value.length < 10) {
        return config.errorInvalid ?? config.errorRequired;
      }
      return null;
    }
    default:
      return null;
  }
}

export function validateAllBookingFields(
  details: BookingDetails
): Partial<Record<BookingFieldKey, string>> {
  const errors: Partial<Record<BookingFieldKey, string>> = {};
  for (const key of BOOKING_FIELD_KEYS) {
    const error = validateBookingField(key, details[key]);
    if (error) {
      errors[key] = error;
    }
  }
  return errors;
}

export function countCapturedFields(details: BookingDetails): number {
  return BOOKING_FIELD_KEYS.filter((key) => Boolean(details[key].trim())).length;
}

export function isBookingComplete(details: BookingDetails): boolean {
  return Object.keys(validateAllBookingFields(details)).length === 0;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getAllowedServiceOptions(): readonly string[] {
  return siteData.contact.form.serviceOptions;
}
