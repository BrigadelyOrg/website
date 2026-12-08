import type { CollectionConfig } from "payload";

import { revalidateSolutionsMenu } from "../../lib/pages/menu-cache";
import { seoTab } from "../fields/seoTab";
import { slugField } from "../fields/slug";
import { statusField } from "../fields/statusField";
import { redirectOnSlugChange } from "../hooks/redirectOnSlugChange";
import { revalidateBlogHooks } from "../hooks/revalidateBlog";
import { PRODUCT_OPTIONS } from "./Solutions";

const MARK_OPTIONS = [
  { label: "Yes", value: "yes" },
  { label: "Partly", value: "partly" },
  { label: "No", value: "no" },
];

/**
 * "Switch to Brigadely": one page per competitor at /switch/<slug>, published
 * one at a time like articles. Each has the comparison table (its rows grouped
 * by category, each side marked yes, partly or no), an optional introduction
 * to each category, who each option is best for, and the date the facts were
 * checked (shown on the page). A published page gets a card on /switch and a
 * link in the header's Resources menu. Every statement about another company
 * must be verified and dated; a page can't be published without that date.
 */
export const Comparisons: CollectionConfig = {
  slug: "comparisons",
  labels: { singular: "Competitor page", plural: "Switch to Brigadely" },
  admin: {
    group: "Website pages",
    useAsTitle: "title",
    defaultColumns: ["title", "competitor", "checkedOn", "status"],
    description: "One page per competitor, at brigadely.com/switch/…. Publishing one adds its card to the Switch to Brigadely page and its link to the Resources menu.",
    preview: (doc) => `/api/preview?path=${encodeURIComponent(`/switch/${String(doc.slug ?? "")}`)}`,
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
            {
              name: "logo",
              label: "Its logo",
              type: "upload",
              relationTo: "media",
              admin: { description: "Optional. A PNG or WebP with a transparent background. Without one, its name is shown." },
            },
            { name: "intro", type: "textarea", required: true },
            {
              name: "summary",
              label: "Card text",
              type: "textarea",
              maxLength: 160,
              admin: { description: "Optional. One or two sentences for its card on the Switch to Brigadely page. Defaults to the intro." },
            },
            {
              name: "sections",
              label: "Category introductions",
              type: "array",
              labels: { singular: "Introduction", plural: "Introductions" },
              admin: { description: "Optional. A headline and a few words beside each category of the table below." },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "category", type: "text", required: true, admin: { width: "50%", description: "The same category name as in the table." } },
                    { name: "product", type: "select", options: PRODUCT_OPTIONS, admin: { width: "50%", description: "Optional. The product page to link to. It also sets the colour." } },
                  ],
                },
                { name: "heading", type: "text", required: true, maxLength: 70, admin: { description: 'e.g. "PAYE and pension go out with the salaries."' } },
                { name: "body", type: "textarea" },
              ],
            },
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
    afterChange: [
      ...revalidateBlogHooks.afterChange,
      redirectOnSlugChange("switch"),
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
