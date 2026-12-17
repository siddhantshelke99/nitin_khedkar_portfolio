import { profile } from "@/data/profile";

/** Builds a wa.me link. Opening it starts a WhatsApp chat with the message pre-filled. */
export function buildWhatsAppUrl(message?: string): string {
  const text = message?.trim() || profile.contact.whatsappDefaultMessage;
  return `https://wa.me/${profile.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Builds a mailto link used as the contact form's email fallback. */
export function buildMailtoUrl({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}): string {
  const subject = `Website enquiry from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    message,
  ].join("\n");
  return `mailto:${profile.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppFormMessage({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}): string {
  return [
    "Hello Dr. Khedkar,",
    "",
    message.trim(),
    "",
    `— ${name.trim()} (${email.trim()})`,
  ].join("\n");
}
