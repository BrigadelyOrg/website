import type { CollectionConfig } from "payload";

import { revalidateBlogHooks } from "../hooks/revalidateBlog";

/** Images for posts and author avatars. Stored in S3 (see payload.config.ts). */
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Image", plural: "Images" },
  admin: { group: "Files" },
  access: {
    // Files are served at /api/media/file/<name> and appear on the public blog.
    read: () => true,
  },
  upload: {
    // Raster images only. SVG is excluded because it can carry scripts and
    // these files are served from brigadely.com itself.
    mimeTypes: ["image/avif", "image/gif", "image/jpeg", "image/png", "image/webp"],
    // A 1200 × 630 crop for link previews (Open Graph and X), made on upload.
    // Images uploaded before this existed have no crop and are shared as uploaded.
    imageSizes: [{ name: "og", width: 1200, height: 630, position: "centre" }],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: {
        description: "Describe the image for screen readers and search engines.",
      },
    },
  ],
  hooks: revalidateBlogHooks,
};
