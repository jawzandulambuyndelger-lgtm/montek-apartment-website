import type { InquiryApartmentOption } from "@/data/translations";

export interface InquiryPayload {
  name: string;
  phone: string;
  email?: string;
  apartmentType: InquiryApartmentOption;
  message?: string;
  /** Honeypot field for spam protection (must remain empty). */
  website?: string;
}

export interface ValidationErrors {
  name?: "nameRequired";
  phone?: "phoneRequired" | "phoneInvalid";
  email?: "emailInvalid";
}

const VALID_APARTMENT_TYPES: ReadonlySet<string> = new Set([
  "general",
  "2-room",
  "3-room",
  "commercial",
  "leasing-60",
  "type-a",
  "type-b",
  "type-c",
  "type-d",
]);

/**
 * Normalizes a Mongolian phone number by stripping spaces, hyphens, and optional +976/976 prefix.
 */
export function normalizeMongolianPhone(raw: string): string {
  const digitsOnly = raw.replace(/[\s\-()]/g, "");
  if (digitsOnly.startsWith("+976")) {
    return digitsOnly.slice(4);
  }
  if (digitsOnly.startsWith("976") && digitsOnly.length === 11) {
    return digitsOnly.slice(3);
  }
  return digitsOnly;
}

export function isValidMongolianPhone(raw: string): boolean {
  const normalized = normalizeMongolianPhone(raw);
  return /^\d{8}$/.test(normalized);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidApartmentType(
  value: string
): value is InquiryApartmentOption {
  return VALID_APARTMENT_TYPES.has(value);
}

export function validateInquiry(payload: Partial<InquiryPayload>): ValidationErrors {
  const errors: ValidationErrors = {};

  const name = (payload.name ?? "").trim();
  if (!name) {
    errors.name = "nameRequired";
  }

  const phone = (payload.phone ?? "").trim();
  if (!phone) {
    errors.phone = "phoneRequired";
  } else if (!isValidMongolianPhone(phone)) {
    errors.phone = "phoneInvalid";
  }

  const email = (payload.email ?? "").trim();
  if (email && !isValidEmail(email)) {
    errors.email = "emailInvalid";
  }

  return errors;
}
