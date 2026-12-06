import type { SelectField } from "payload";

/** Draft / Published: only published entries appear on the site (drafts can be previewed by signed-in users). */
export const statusField = (description = "Only published entries appear on the site."): SelectField => ({
  name: "status",
  type: "select",
  required: true,
  defaultValue: "draft",
  index: true,
  options: [
    { label: "Draft", value: "draft" },
    { label: "Published", value: "published" },
  ],
  admin: { position: "sidebar", description },
});
