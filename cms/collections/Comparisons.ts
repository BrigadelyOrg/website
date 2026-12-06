import type { CollectionConfig } from "payload";

import { seoTab } from "../fields/seoTab";
import { slugField } from "../fields/slug";
import { statusField } from "../fields/statusField";
import { redirectOnSlugChange } from "../hooks/redirectOnSlugChange";
import { revalidateBlogHooks } from "../hooks/revalidateBlog";

const MARK_OPTIONS = [
  { label: "Yes", value: "yes" },
  { label: "Partly", value: "partly" },
  { label: "No", value: "no" },
];

/**
 * Comparison pages at /compare/<slug>: the comparison table (its rows grouped
 * by category, each side marked yes, partly or no), who each option is best
 * for, and the date the facts were checked (shown on the page). Every
 * statement about another company must be verified and dated; a comparison
 * can't be published without a "checked on" date.
 */
export const Comparisons: CollectionConfig = {
  slug: "comparisons",
  labels: { singular: "Comparison", plural: "Comparisons" },
  admin: {
    group: "Pages",
    useAsTitle: "title",
    defaultColumns: ["title", "checkedOn", "status", "updatedAt"],
    description: "Comparison pages at brigadely.com/compare/…",
    preview: (doc) => `/api/preview?path=${encodeURIComponent(`/compare/${String(doc.slug ?? "")}`)}`,
  },
  defaultSort: "title",
  fields: [
    { name: "title", type: "text", required: true, admin: { description: 'e.g. "Brigadely vs Excel for payroll"' } },
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
            { name: "competitor", label: "The other option", type: "text", required: true, admin: { description: 'Its name as a column heading, e.g. "Spreadsheets".' } },
            { name: "intro", type: "textarea", required: true },
            {
              name: "rows",
              label: "Comparison table",
              type: "array",
              labels: { singular: "Row", plural: "Rows" },
              admin: {
                description:
                  "Rows with the same category are shown together, numbered, in the order their categories first appear.",
              },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "criterion", type: "text", required: true, admin: { width: "50%" } },
                    {
                      name: "category",
                      type: "text",
                      admin: { width: "50%", description: 'e.g. "Statutory compliance". Leave empty to show the row under "Side by side".' },
                    },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    { name: "brigadely", label: "Brigadely", type: "textarea", required: true, admin: { width: "50%" } },
                    { name: "other", label: "The other option", type: "textarea", required: true, admin: { width: "50%" } },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    {
                      name: "brigadelyMark",
                      label: "Brigadely does this",
                      type: "select",
                      options: MARK_OPTIONS,
                      admin: { width: "50%", description: "Optional. Shown as a tick, a half tick or a cross." },
                    },
                    {
                      name: "otherMark",
                      label: "The other option does this",
                      type: "select",
                      options: MARK_OPTIONS,
                      admin: { width: "50%", description: "Optional. Only mark what you have checked." },
                    },
                  ],
                },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "bestForBrigadely", label: "Brigadely is best for", type: "textarea", admin: { width: "50%" } },
                { name: "bestForOther", label: "The other option is best for", type: "textarea", admin: { width: "50%" } },
              ],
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
          ],
        },
        seoTab,
      ],
    },
    slugField("title"),
    {
      name: "checkedOn",
      label: "Facts checked on",
      type: "date",
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayOnly", displayFormat: "MMM d, yyyy" },
        description: 'Shown on the page as "Checked on …". Required to publish.',
      },
    },
    {
      ...statusField(),
      validate: (value: unknown, { siblingData }: { siblingData: { checkedOn?: string | null } }) =>
        value !== "published" || siblingData.checkedOn ? true : "Set “Facts checked on” before publishing.",
    },
  ],
  hooks: {
    ...revalidateBlogHooks,
    afterChange: [...revalidateBlogHooks.afterChange, redirectOnSlugChange("compare")],
  },
};
