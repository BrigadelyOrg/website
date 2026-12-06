import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";

import { revalidateRedirectsCache } from "../../lib/redirects-cache";

const afterChange: CollectionAfterChangeHook = ({ doc }) => {
  revalidateRedirectsCache();
  return doc;
};

const afterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidateRedirectsCache();
  return doc;
};

export const revalidateRedirectsHooks = { afterChange: [afterChange], afterDelete: [afterDelete] };
