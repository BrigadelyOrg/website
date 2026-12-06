import type { Block } from "payload";

import { FEATURE_NAV, FEATURE_SLUGS } from "../../content/navigation";

/**
 * Editor block: a call to action for the reader's stage, rendered by
 * components/cta/Cta.tsx.
 * - Learn: a related guide (an article or glossary term).
 * - Consider: how a product works, and pricing.
 * - Decide: start the free trial, book a demo, or chat on WhatsApp.
 */
export const CallToActionBlock: Block = {
  slug: "callToAction",
  interfaceName: "CallToActionBlock",
  labels: { singular: "Call to action", plural: "Calls to action" },
  fields: [
    {
      name: "stage",
      type: "select",
      required: true,
      defaultValue: "consideration",
      options: [
        { label: "Learn: point to a related guide", value: "educational" },
        { label: "Consider: how it works and pricing", value: "consideration" },
        { label: "Decide: free trial, demo, WhatsApp", value: "decision" },
      ],
    },
    {
      name: "heading",
      type: "text",
      maxLength: 90,
      admin: { description: "Optional. Leave blank for the standard heading." },
    },
    {
      name: "body",
      type: "textarea",
      maxLength: 240,
      admin: { description: "Optional. One or two sentences." },
    },
    {
      name: "product",
      type: "select",
      options: FEATURE_SLUGS.map((slug) => ({ label: FEATURE_NAV[slug].name, value: slug })),
      admin: {
        condition: (_, siblingData) => siblingData?.stage === "consideration",
        description: "The product page to send readers to.",
      },
    },
    {
      name: "guide",
      type: "relationship",
      relationTo: ["posts", "glossary"],
      admin: {
        condition: (_, siblingData) => siblingData?.stage === "educational",
        description: "The article or glossary term to recommend.",
      },
    },
  ],
};
