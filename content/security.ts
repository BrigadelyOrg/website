/**
 * The /security page. Every statement is a TODO(selim) until it is confirmed:
 * set `confirmed: true` only once the fact is checked. The page is hidden in
 * production unless ENABLE_SECURITY_PAGE=true (app/(frontend)/security/page.tsx).
 */
export type SecurityStatement = {
  text: string;
  confirmed: boolean;
  /** Optional link after the text. */
  link?: { label: string; href: string };
};

export type SecurityTopic = { id: string; title: string; summary: string; statements: SecurityStatement[] };

export const SECURITY_TOPICS: readonly SecurityTopic[] = [
  {
    id: "data-protection",
    title: "Data protection",
    summary: "How personal data about your business, staff and payees is collected, stored and protected.",
    statements: [
      {
        text: "Our privacy policy explains what personal data we collect, how we use it and the rights you have over it.",
        confirmed: true,
        link: { label: "Read the privacy policy", href: "/privacy" },
      },
      {
        text: "TODO(selim): how Brigadely complies with the Nigeria Data Protection Act 2023, e.g. registration with the Nigeria Data Protection Commission and who the data protection officer is.",
        confirmed: false,
      },
      { text: "TODO(selim): where customer data is stored and processed.", confirmed: false },
      {
        text: "TODO(selim): whether data is encrypted in transit and at rest (the home page FAQ currently says it is).",
        confirmed: false,
      },
    ],
  },
  {
    id: "roles-and-approvals",
    title: "Roles and approval controls",
    summary: "Who in your team can see, prepare and approve payments.",
    statements: [
      {
        text: "TODO(selim): which team roles exist and what each can see and do (the home page FAQ says access is role-controlled).",
        confirmed: false,
      },
      {
        text: "TODO(selim): which payments need approval before they are sent, and whether one person can both prepare and approve a payment.",
        confirmed: false,
      },
    ],
  },
  {
    id: "audit-trail",
    title: "Audit trail",
    summary: "The record kept of every payment and change.",
    statements: [
      {
        text: "TODO(selim): what is recorded for each payment and change (who, what and when), and how long records are kept.",
        confirmed: false,
      },
    ],
  },
  {
    id: "payment-infrastructure",
    title: "Payment infrastructure",
    summary: "How money reaches your wallet and leaves it.",
    statements: [
      { text: "Each business gets a dedicated account number to fund its Brigadely wallet.", confirmed: true },
      { text: "TODO(selim): which licensed banks or payment partners hold funds and move payments.", confirmed: false },
    ],
  },
];

/** Shown at the end of the page (the address is also in the privacy policy). */
export const SECURITY_CONTACT = "security@brigadely.com";
