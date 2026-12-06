import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from "@payloadcms/plugin-seo/fields";
import type { Tab } from "payload";

/** The SEO tab shared by public collections: stored as meta.title / meta.description / meta.image. */
export const seoTab: Tab = {
  name: "meta",
  label: "SEO",
  fields: [
    OverviewField({ titlePath: "meta.title", descriptionPath: "meta.description", imagePath: "meta.image" }),
    MetaTitleField({ hasGenerateFn: true }),
    MetaImageField({ relationTo: "media" }),
    MetaDescriptionField({ hasGenerateFn: true }),
    PreviewField({ hasGenerateFn: true, titlePath: "meta.title", descriptionPath: "meta.description" }),
  ],
};
