import type { CollectionConfig } from "payload";

import { FEATURE_NAV, FEATURE_SLUGS } from "../../content/navigation";
import { seoTab } from "../fields/seoTab";
import { slugField } from "../fields/slug";
import { statusField } from "../fields/statusField";
import { redirectOnSlugChange } from "../hooks/redirectOnSlugChange";
import { revalidateBlogHooks } from "../hooks/revalidateBlog";
import { revalidateSolutionsMenu } from "../../lib/pages/menu-cache";

export const PRODUCT_OPTIONS = FEATURE_SLUGS.map((slug) => ({ label: FEATURE_NAV[slug].name, value: slug }));

/** The three page designs (app/(frontend)/solutions/[slug]/page.tsx). */
export const SOLUTION_LAYOUTS = [
  { label: "Industry", value: "industry" },
  { label: "Team", value: "team" },
  { label: "Partner", value: "partner" },
] as const;

/**
 * Industry, team and partner pages at /solutions/<slug> (schools, finance
 * teams, accounting firms…). Problem-led: the hero, the problems the reader
 * has, how Brigadely helps (each linked to a product page), an optional
 * testimonial, FAQs and a closing call to action. Each page picks one of three
 * designs (`layout`) and can have its own photos. Pages appear in the header's
 * "Who it's for" menu through the "Who it's for menu" setting.
 *
 * Claims must follow content/capabilities.ts and the product truth table;
 * anything unconfirmed stays a TODO in a draft.
 */
export const Solutions: CollectionConfig = {
  slug: "solutions",
  labels: { singular: "Who it's for page", plural: "Who it's for pages" },
  admin: {
    group: "Website pages",
    useAsTitle: "title",
    defaultColumns: ["title", "status", "updatedAt"],
    description: "Industry, team and partner pages at brigadely.com/solutions/…",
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
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  admin: {
                    description:
                      "Optional. A photo of the people this page is for, at least 1200 px wide. Portrait or landscape both work; product drawings are laid over it.",
                  },
                },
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
                {
                  type: "row",
                  fields: [
                    {
                      name: "product",
                      type: "select",
                      options: PRODUCT_OPTIONS,
                      admin: { width: "50%", description: "The product page this links to. It also picks the product drawing shown beside it." },
                    },
                    {
                      name: "label",
                      type: "text",
                      maxLength: 30,
                      admin: { width: "50%", description: 'Optional. A short label above the title, e.g. "Payroll runs". Defaults to the product name.' },
                    },
                  ],
                },
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  admin: {
                    description: "Optional. A photo shown behind the product drawing (Team and Partner designs).",
                  },
                },
              ],
            },
            {
              name: "proof",
              label: "Testimonial",
              type: "relationship",
              relationTo: "case-studies",
              admin: {
                description:
                  'Optional. Shown under "What our customers say about us", only if it is published and the customer approved it.',
              },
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
                    { label: "Decide: free trial and demo", value: "decision" },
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
    {
      name: "layout",
      label: "Page design",
      type: "select",
      required: true,
      defaultValue: "industry",
      options: [...SOLUTION_LAYOUTS],
      admin: {
        position: "sidebar",
        description:
          "Industry: photo with the ledger over it, numbered problems, a dark band of tabs. Team: a wide dark photo hero, then a large section for each way Brigadely helps. Partner: a centred headline over a wide photo with a client list, then a dark grid.",
      },
    },
    {
      name: "menu",
      label: "In the “Who it's for” menu",
      type: "group",
      admin: {
        position: "sidebar",
        description: "Add the page to a group in Website pages → Who it's for menu to show it there.",
      },
      fields: [
        { name: "label", label: "Menu name", type: "text", maxLength: 40, admin: { description: 'e.g. "Schools". Defaults to the title.' } },
        { name: "subtitle", type: "text", maxLength: 60, admin: { description: 'Optional. One short line under the name, e.g. "Pay staff, remit PAYE and pension".' } },
      ],
    },
  ],
  hooks: {
    ...revalidateBlogHooks,
    afterChange: [
      ...revalidateBlogHooks.afterChange,
      redirectOnSlugChange("solutions"),
      ({ doc }) => {
        revalidateSolutionsMenu();
        return doc;
      },
    ],
    afterDelete: [
      ...revalidateBlogHooks.afterDelete,
      ({ doc }) => {
        revalidateSolutionsMenu();
        return doc;
      },
    ],
  },
};
