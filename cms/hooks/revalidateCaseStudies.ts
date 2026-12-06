import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";

import { revalidateCaseStudies } from "../../lib/case-studies-cache";

const afterChange: CollectionAfterChangeHook = ({ doc }) => {
  revalidateCaseStudies();
  return doc;
};

const afterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidateCaseStudies();
  return doc;
};

export const revalidateCaseStudiesHooks = { afterChange: [afterChange], afterDelete: [afterDelete] };
