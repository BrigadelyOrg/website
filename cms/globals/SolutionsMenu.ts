import type { GlobalAfterChangeHook, GlobalConfig } from "payload";

import { revalidateSolutionsMenu } from "../../lib/pages/menu-cache";
import { adminsOnly, signedIn } from "../access";

const revalidate: GlobalAfterChangeHook = ({ doc }) => {
  revalidateSolutionsMenu();
  return doc;
};

/**
 * The "Who it's for" menu in the site header: up to four columns (groups),
 * each listing solution pages. Drag groups, and pages within a group, to
 * reorder them. Only published pages appear on the site; each one shows its
 * own menu name and subtitle (set on the solution page, in the sidebar).
 */
export const SolutionsMenu: GlobalConfig = {
  slug: "solutions-menu",
  label: "Who it's for menu",
  admin: {
    group: "Website pages",
    description:
      'The "Who it\'s for" menu in the site header. Each group is a column; drag groups and pages to reorder them. Draft pages are left out until they are published.',
  },
  access: {
    read: signedIn,
    update: adminsOnly,
  },
  fields: [
    {
      name: "groups",
      type: "array",
      labels: { singular: "Group", plural: "Groups" },
      maxRows: 4,
      admin: { initCollapsed: false },
      fields: [
        {
          name: "heading",
          type: "text",
          required: true,
          maxLength: 30,
          admin: { description: 'The column heading, e.g. "By industry" or "By team".' },
        },
        {
          name: "pages",
          type: "relationship",
          relationTo: "solutions",
          hasMany: true,
          admin: { description: "The solution pages in this column, in order. Drag to reorder." },
        },
      ],
    },
  ],
  hooks: { afterChange: [revalidate] },
};
