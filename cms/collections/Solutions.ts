import type { CollectionConfig } from "payload";

import { FEATURE_NAV, FEATURE_SLUGS } from "../../content/navigation";
import { seoTab } from "../fields/seoTab";
import { slugField } from "../fields/slug";
import { statusField } from "../fields/statusField";
import { redirectOnSlugChange } from "../hooks/redirectOnSlugChange";
import { revalidateBlogHooks } from "../hooks/revalidateBlog";

const PRODUCT_OPTIONS = FEATURE_SLUGS.map((slug) => ({ label: FEATURE_NAV[slug].name, value: slug }));

/**
 * Industry and audience pages at /solutions/<slug> (accounting firms, schools,
 * healthcare…). Problem-led: the hero, the problems the reader has, how
 * Brigadely helps (each linked to a product page), optional proof, FAQs and a
 * closing call to action. Claims must follow content/capabilities.ts and the
 * product truth table; anything unconfirmed stays a TODO in a draft.
 */
export const Solutions: CollectionConfig = {
  slug: "solutions",
  labels: { singular: "Solution page", plural: "Solution pages" },
  admin: {
    group: "Pages",
    useAsTitle: "title",
    defaultColumns: ["title", "status", "updatedAt"],
    description: "Industry and audience pages at brigadely.com/solutions/…",
    preview: (doc) => `/api/preview?path=${encodeURIComponent(`/solutions/${String(doc.slug ?? "")}`)}`,
  },
  defaultSort: "title",
  fields: [
    { name: "title", type: "text", required: true, admin: { description: 'Who the page is for, e.g. "Accounting firms".' } },
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
            {
              name: "hero",
              type: "group",
              fields: [
                { name: "eyebrow", type: "text", admin: { description: 'Small label above the headline, e.g. "For accounting firms".' } },
                { name: "heading", type: "text", required: true },
                { name: "emphasis", type: "text", admin: { description: "Optional. The words of the headline shown in green (must appear in it)." } },
                { name: "body", type: "textarea", required: true },
              ],
            },
            {
              name: "problems",
              type: "array",
              labels: { singular: "Problem", plural: "Problems" },
              admin: { description: "The problems this reader has, in their words." },
              fields: [
                { name: "title", type: "text", required: true },
                { name: "body", type: "textarea", required: true },
              ],
            },
            {
              name: "helps",
              label: "How Brigadely helps",
              type: "array",
              labels: { singular: "Item", plural: "Items" },
              fields: [
                { name: "title", type: "text", required: true },
                { name: "body", type: "textarea", required: true },
                { name: "product", type: "select", options: PRODUCT_OPTIONS, admin: { description: "The product page this links to." } },
              ],
            },
            {
              name: "proof",
              type: "relationship",
              relationTo: "case-studies",
              admin: { description: "Optional. A customer quote (only shown if it is published and approved)." },
            },
            {
              name: "faqs",
              label: "FAQs",
              type: "array",
              labels: { singular: "FAQ", plural: "FAQs" },
              fields: [
                { name: "question", type: "text", required: true },
                { name: "answer", type: "textarea", required: true },
              ],
            },
            {
              name: "cta",
              label: "Closing call to action",
              type: "group",
              fields: [
                {
                  name: "stage",
                  type: "select",
                  defaultValue: "decision",
                  options: [
                    { label: "Consider: how it works and pricing", value: "consideration" },
                    { label: "Decide: free trial, demo, WhatsApp", value: "decision" },
                  ],
                },
                { name: "heading", type: "text", maxLength: 90 },
                { name: "body", type: "textarea", maxLength: 240 },
              ],
            },
          ],
        },
        seoTab,
      ],
    },
    slugField("title"),
    statusField(),
  ],
  hooks: {
    ...revalidateBlogHooks,
    afterChange: [...revalidateBlogHooks.afterChange, redirectOnSlugChange("solutions")],
  },
};
