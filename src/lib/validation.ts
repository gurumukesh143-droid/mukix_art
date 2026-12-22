// Blueprint-synced limits matching firebase-blueprint.json and firestore.rules verbatim.
export const LIMITS = {
  TITLE_MAX: 120,
  SHORT_MAX: 120,
  NAME_MAX: 100,
  CUSTOMER_NAME_MAX: 120,
  EMAIL_MAX: 160,
  WHATSAPP_MAX: 30,
  BUDGET_MAX: 100,
  DATE_MAX: 40,
  PREF_MAX: 200,
  ADDRESS_MAX: 240,
  SETTINGS_ADDRESS_MAX: 280,
  SUBJECT_MAX: 160,
  DESC_MAX: 2500,
  ARTWORK_DESC_MAX: 1000,
  REVIEW_MAX: 1000,
  NOTES_MAX: 1000,
  IMAGE_DATA_MAX: 300000,
  PHOTO_DATA_MAX: 250000,
  SERVICE_ITEMS_MAX: 20,
} as const;

export const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length >= 5 && trimmed.length <= LIMITS.EMAIL_MAX && EMAIL_REGEX.test(trimmed);
}

export function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 120);
}

export function formatWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/[^0-9]/g, '');
  const fullNumber = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}

export function getInstagramUrl(handle: string): string {
  const clean = handle.replace(/^@/, '').trim();
  return `https://www.instagram.com/${encodeURIComponent(clean)}/`;
}
