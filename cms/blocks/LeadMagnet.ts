import type { Block } from "payload";

/**
 * Editor block: offers a PDF from Files → PDF downloads in exchange for an email
 * address (components/EmailCapture.tsx, lead-magnet variant). The address goes
 * to Plunk, whose automation emails the file; the reader also gets the link
 * straight away.
 */
export const LeadMagnetBlock: Block = {
  slug: "leadMagnet",
  interfaceName: "LeadMagnetBlock",
  labels: { singular: "Lead magnet", plural: "Lead magnets" },
  fields: [
    {
      name: "download",
      type: "upload",
      relationTo: "downloads",
      required: true,
      admin: { description: "Choose a PDF from Files → PDF downloads." },
    },
  ],
};
