import type { CollectionConfig } from "payload";

import { FEATURE_NAV, FEATURE_SLUGS } from "../../content/navigation";
import { adminsOnly } from "../access";
import { revalidateBlogHooks } from "../hooks/revalidateBlog";

/**
 * Lead magnets: PDFs (guides, templates, checklists) offered in exchange for
 * an email address, through the editor's "Lead magnet" block. The email goes
 * to Plunk; Plunk automations send the file. Files are public once uploaded.
 */
export const Downloads: CollectionConfig = {
  slug: "downloads",
  labels: { singular: "PDF download", plural: "PDF downloads" },
  admin: {
    group: "Files",
    useAsTitle: "title",
    defaultColumns: ["title", "filename", "updatedAt"],
    description: "PDFs offered in articles with the editor's Lead magnet block.",
  },
  access: {
    // The file is the thing being offered; it is served at /api/downloads/file/….
    read: () => true,
    create: adminsOnly,
    update: adminsOnly,
    delete: adminsOnly,
  },
  upload: {
    mimeTypes: ["application/pdf"],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      maxLength: 90,
      admin: { description: 'What the reader gets, e.g. "2027 employer compliance calendar".' },
    },
    {
      name: "description",
      type: "textarea",
      maxLength: 240,
      admin: { description: "One or two sentences shown with the download form." },
    },
    {
      name: "product",
      label: "Related product page",
      type: "select",
      options: FEATURE_SLUGS.map((slug) => ({ label: FEATURE_NAV[slug].name, value: slug })),
      admin: { description: 'Optional. After the download, "See how Brigadely handles this" links here.' },
    },
  ],
  hooks: revalidateBlogHooks,
};
