import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from "@payloadcms/plugin-seo/fields";
import type { CollectionConfig } from "payload";

import { PILLARS } from "../../content/pillars";
import { slugField } from "../fields/slug";
import { redirectOnSlugChange } from "../hooks/redirectOnSlugChange";
import { revalidateBlogHooks } from "../hooks/revalidateBlog";

/** Date-only values are stored at 12:00 UTC (as Payload's date picker does). */
function todayAtNoonUTC(): string {
  const now = new Date();
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12),
  ).toISOString();
}

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Blog post", plural: "Blog posts" },
  admin: {
    group: "Blog and glossary",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "status", "publishedDate"],
  },
  defaultSort: "-publishedDate",
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
            {
              name: "coverImage",
              type: "upload",
              relationTo: "media",
              required: true,
              admin: {
                description:
                  "Shown on blog cards and at the top of the article. Use a 16:9 image, at least 1600 × 900.",
              },
            },
            {
              name: "excerpt",
              type: "textarea",
              required: true,
              admin: {
                description:
                  "One or two sentences. Shown under the title, and used as the search description unless the SEO tab sets one.",
              },
            },
            {
              name: "keyTakeaways",
              label: "Key takeaways",
              type: "array",
              maxRows: 5,
              labels: { singular: "Takeaway", plural: "Takeaways" },
              admin: {
                description: "Optional. Two to five short points, shown in a box at the top of the article.",
              },
              fields: [
                {
                  name: "text",
                  type: "textarea",
                  required: true,
                  maxLength: 240,
                },
              ],
            },
            {
              name: "content",
              type: "richText",
              required: true,
              admin: {
                description:
                  'Format each section title as Heading 2 (type "## " at the start of a line, or use the toolbar). Those headings make up the table of contents beside the article.',
              },
            },
            {
              name: "faqs",
              label: "FAQs",
              type: "array",
              labels: { singular: "FAQ", plural: "FAQs" },
              admin: {
                description:
                  "Optional. Shown as expandable questions at the end of the article, and to search engines as FAQ data.",
              },
              fields: [
                {
                  name: "question",
                  type: "text",
                  required: true,
                },
                {
                  name: "answer",
                  type: "textarea",
                  required: true,
                },
              ],
            },
          ],
        },
        {
          // Stored as meta.title / meta.description / meta.image.
          name: "meta",
          label: "SEO",
          fields: [
            {
              name: "keywords",
              label: "SEO keywords",
              type: "text",
              hasMany: true,
              maxRows: 8,
              maxLength: 60,
              admin: {
                description:
                  "What people would type into Google to find this post. Type one and press Enter. Put the main one first, and use it in the title, the opening paragraph and the fields below.",
              },
            },
            OverviewField({
              titlePath: "meta.title",
              descriptionPath: "meta.description",
              imagePath: "meta.image",
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: "media" }),
            MetaDescriptionField({ hasGenerateFn: true }),
            PreviewField({
              hasGenerateFn: true,
              titlePath: "meta.title",
              descriptionPath: "meta.description",
            }),
          ],
        },
      ],
    },
    slugField("title"),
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
      admin: {
        position: "sidebar",
        description: "Only published articles appear on the site.",
      },
    },
    {
      name: "publishedDate",
      type: "date",
      required: true,
      index: true,
      defaultValue: todayAtNoonUTC,
      admin: {
        position: "sidebar",
        date: {
          pickerAppearance: "dayOnly",
          displayFormat: "MMM d, yyyy",
        },
      },
    },
    {
      name: "readTime",
      type: "number",
      label: "Read Time (minutes)",
      required: true,
      min: 1,
      admin: {
        position: "sidebar",
        step: 1,
      },
    },
    {
      name: "pillar",
      type: "select",
      options: PILLARS.map(({ label, value }) => ({ label, value })),
      admin: {
        position: "sidebar",
        description: "The topic cluster. Picks the related articles and the product page the article links to.",
      },
    },
    {
      name: "buyerIntent",
      label: "Buyer-intent article",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
        description:
          "For articles read by people choosing a provider (comparisons, pricing, \"how to choose\"). Adds a trial and demo bar on phones and a one-time email prompt.",
      },
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      required: true,
      admin: {
        position: "sidebar",
        // Shows a "+" button to create a new category without leaving the post.
        allowCreate: true,
      },
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "users",
      required: true,
      // Pre-selects the signed-in writer. Without a signed-in user (Local API
      // scripts) this yields undefined, which Payload treats as "no default";
      // its DefaultValue type just doesn't model that case.
      defaultValue: ({ user }) => user?.id as number,
      admin: {
        position: "sidebar",
      },
    },
  ],
  hooks: {
    ...revalidateBlogHooks,
    afterChange: [...revalidateBlogHooks.afterChange, redirectOnSlugChange("blog")],
  },
};
