/**
 * Brigadely's WhatsApp group: an invite link such as
 * https://chat.whatsapp.com/AbCdEf123, from NEXT_PUBLIC_WHATSAPP_GROUP_URL.
 * Group invite links can't carry a pre-filled message, so every button opens
 * the same group.
 */
const WHATSAPP_HOSTS = new Set(["chat.whatsapp.com", "whatsapp.com", "www.whatsapp.com", "wa.me"]);

/** The link if it is an https WhatsApp link, otherwise "" (a typo never produces a broken button). */
export function whatsappGroupUrl(raw: string | undefined): string {
  try {
    const url = new URL((raw ?? "").trim());
    return url.protocol === "https:" && WHATSAPP_HOSTS.has(url.hostname) ? url.toString() : "";
  } catch {
    return "";
  }
}
