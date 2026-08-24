export type ProjectType =
  | "landing-page"
  | "web-development"
  | "telegram-bot"
  | "presentations"
  | "other";

export const projectTypeOptions: { value: ProjectType; label: string }[] = [
  { value: "landing-page", label: "Landing Page" },
  { value: "web-development", label: "Veb-sayt" },
  { value: "telegram-bot", label: "Telegram Bot" },
  { value: "presentations", label: "Prezentatsiya" },
  { value: "other", label: "Boshqa" },
];

export interface ContactFormData {
  name: string;
  contact: string;
  projectType: ProjectType | "";
  budget: string;
  message: string;
  /** Honeypot field — must stay empty. Filled in only by bots. */
  company: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export function validateContactForm(data: Partial<ContactFormData>): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Ismingizni kiriting (kamida 2 belgi).";
  }

  if (!data.contact || data.contact.trim().length < 5) {
    errors.contact = "Telefon raqam yoki Telegram username kiriting.";
  }

  if (!data.projectType) {
    errors.projectType = "Loyiha turini tanlang.";
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Loyiha haqida qisqacha yozing (kamida 10 belgi).";
  }

  return errors;
}

/**
 * Persists a validated contact message.
 *
 * TODO(supabase): write to the `contact_messages` table once Supabase is
 * wired up (see spec §33). Until then this just logs server-side so
 * submissions during the pre-backend phase aren't silently dropped.
 */
export async function saveContactMessage(data: ContactFormData): Promise<void> {
  console.log("[contact] new message:", {
    name: data.name,
    contact: data.contact,
    projectType: data.projectType,
    budget: data.budget || null,
    message: data.message,
    receivedAt: new Date().toISOString(),
  });
}
