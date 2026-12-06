/**
 * The consent wording shown under each form. The server stores the exact
 * wording with the contact in Plunk (with a timestamp), as the Nigeria Data
 * Protection Act expects, so the forms and the server must use these strings.
 */
export const CONSENT_TEXT = {
  newsletter: "We'll email you our monthly guide. Unsubscribe any time.",
  "lead-magnet": "We'll email you this and occasional guides. Unsubscribe any time.",
  "calculator-followup": "We'll email you the calendar and an alert when tax rules change. Unsubscribe any time.",
  "demo-request": "We'll use these details to arrange your demo.",
  "demo-request-marketing": "Send me occasional guides by email. Unsubscribe any time.",
} as const;
