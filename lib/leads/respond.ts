import { CONTACT_EMAIL, WHATSAPP_GROUP_URL } from "../site";

/** The message a visitor sees when a lead can't be saved (the brief's wording). */
export const TRY_AGAIN = WHATSAPP_GROUP_URL
  ? "Something went wrong, please try again or reach us in our WhatsApp group."
  : `Something went wrong, please try again or email us at ${CONTACT_EMAIL}.`;

export const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
