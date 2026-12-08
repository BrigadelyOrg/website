import type { CollectionConfig } from "payload";

import { slugField } from "../fields/slug";
import { revalidateBlogHooks } from "../hooks/revalidateBlog";

/** Blog categories. Writers can also create these inline from a post. */
export const Categories: CollectionConfig = {
  slug: "categories",
  labels: { singular: "Blog category", plural: "Blog categories" },
  admin: {
    group: "Blog and glossary",
    useAsTitle: "title",
    defaultColumns: ["title", "slug"],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    slugField("title"),
  ],
  hooks: revalidateBlogHooks,
};
