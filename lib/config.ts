/** Digits only, international format, e.g. "2348012345678". Set in .env.local */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

/** Link used by every "Chat on WhatsApp" button. */
export const WA = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}`
  : "https://wa.me/";
