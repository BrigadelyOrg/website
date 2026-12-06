import type { CollectionConfig } from "payload";

import { adminsOnly, signedIn } from "../access";
import { revalidateCaseStudiesHooks } from "../hooks/revalidateCaseStudies";

/**
 * Real customer stories and quotes. Published entries with the customer's
 * approval appear in the Testimonials section (home page and /pricing); with
 * none, that section isn't shown at all. Never add sample or invented content.
 */
export const CaseStudies: CollectionConfig = {
  slug: "case-studies",
  labels: { singular: "Case study", plural: "Case studies" },
  admin: {
    group: "Content",
    useAsTitle: "customer",
    defaultColumns: ["customer", "quoteAuthor", "status", "updatedAt"],
    description:
      "Customer quotes shown on the home page and /pricing. Only published entries whose customer approved the quote appear.",
  },
  access: {
    read: signedIn,
    create: adminsOnly,
    update: adminsOnly,
    delete: adminsOnly,
  },
  defaultSort: "-updatedAt",
  fields: [
    {
      name: "customer",
      type: "text",
      required: true,
      admin: { description: "The company's name, as it should appear on the site." },
    },
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
      admin: { description: "Optional. The company's logo." },
    },
    {
      name: "quote",
      type: "textarea",
      required: true,
      maxLength: 400,
      admin: { description: "The customer's own words, exactly as approved. No quotation marks: the site adds them." },
    },
    {
      type: "row",
      fields: [
        { name: "quoteAuthor", label: "Quote by", type: "text", required: true, admin: { width: "50%" } },
        {
          name: "quoteRole",
          label: "Their role",
          type: "text",
          admin: { width: "50%", description: 'e.g. "Finance Manager"' },
        },
      ],
    },
    {
      name: "outcome",
      type: "text",
      maxLength: 120,
      admin: {
        description: 'Optional. One measurable result the customer has confirmed, e.g. "Payroll for 40 staff in one approval".',
      },
    },
    {
      name: "approved",
      label: "The customer approved this quote for publication",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar" },
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      index: true,
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
      admin: { position: "sidebar", description: "Shown on the site only when published and approved." },
      validate: (value: unknown, { siblingData }: { siblingData: { approved?: boolean } }) =>
        value !== "published" || siblingData.approved
          ? true
          : "Tick “The customer approved this quote for publication” before publishing.",
    },
  ],
  hooks: revalidateCaseStudiesHooks,
};
