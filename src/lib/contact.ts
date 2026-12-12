import { services } from "@/data/services";

/** Shared by the enquiry form (client) and /api/contact (server). */

export const serviceOptions = [
  ...services.map((service) => ({ value: service.slug, label: service.title })),
  { value: "other", label: "Other / not sure" },
];

export type EnquiryInput = {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export type EnquiryField = keyof EnquiryInput;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const LIMITS = { fullName: 100, companyName: 150, email: 200, phone: 20, message: 3000 } as const;
export const MIN_MESSAGE = 20;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: EnquiryField, raw: string): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "fullName":
      if (!value) return "Please enter your full name.";
      if (value.length < 2) return "Please enter at least 2 characters.";
      if (value.length > LIMITS.fullName) return `Please keep this under ${LIMITS.fullName} characters.`;
      return;
    case "companyName":
      if (value.length > LIMITS.companyName) return `Please keep this under ${LIMITS.companyName} characters.`;
      return;
    case "email":
      if (!value) return "Please enter your email address.";
      if (value.length > LIMITS.email || !EMAIL_RE.test(value)) return "Please enter a valid email address, like name@company.com.";
      return;
    case "phone": {
      if (!value) return "Please enter your phone number.";
      const digits = value.replace(/[\s\-()+.]/g, "");
      if (!/^\d+$/.test(digits) || digits.length < 10 || digits.length > 15)
        return "Please enter a valid phone number with 10 to 15 digits.";
      return;
    }
    case "service":
      if (!value) return "Please choose the service you need.";
      if (!serviceOptions.some((option) => option.value === value)) return "Please choose a service from the list.";
      return;
    case "message":
      if (!value) return "Please tell us about your requirement.";
      if (value.length < MIN_MESSAGE) return `Please add a little more detail (at least ${MIN_MESSAGE} characters).`;
      if (value.length > LIMITS.message) return `Please keep your message under ${LIMITS.message} characters.`;
      return;
  }
}

export const FIELD_ORDER: EnquiryField[] = ["fullName", "companyName", "email", "phone", "service", "message"];

/** Strips control characters; single-line fields also lose line breaks. */
function sanitize(field: EnquiryField, raw: string) {
  const cleaned = raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  return (field === "message" ? cleaned.replace(/\r\n?/g, "\n") : cleaned.replace(/[\r\n]+/g, " ")).trim();
}

export function validateEnquiry(input: Partial<Record<EnquiryField, unknown>>) {
  const data = {} as EnquiryInput;
  const errors: EnquiryErrors = {};
  for (const field of FIELD_ORDER) {
    const value = sanitize(field, typeof input[field] === "string" ? (input[field] as string) : "");
    const error = validateField(field, value);
    if (error) errors[field] = error;
    data[field] = value;
  }
  return Object.keys(errors).length ? { ok: false as const, errors } : { ok: true as const, data };
}

/** Spam controls shared with the server. */
export const HONEYPOT_FIELD = "website";
export const MIN_FILL_MS = 3000;
