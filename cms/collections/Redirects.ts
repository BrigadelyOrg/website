import type { CollectionConfig, TextFieldSingleValidation } from "payload";

import { validateLink } from "../../lib/links";
import { adminsOnly, signedIn } from "../access";
import { revalidateRedirectsHooks } from "../hooks/revalidateRedirects";

/** "/glossary/old-name" (no trailing slash, no query string), or null if it isn't a path. */
export function normalizePath(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().split(/[?#]/)[0].replace(/\/+$/, "");
  return trimmed.startsWith("/") && trimmed.length > 1 ? trimmed : null;
}

const validateFrom: TextFieldSingleValidation = (value) =>
  normalizePath(value) ? true : 'Enter a path on this site, starting with "/", e.g. "/glossary/firs-vs-sirs".';

/**
 * Old addresses that send visitors and search engines to a new one (a
 * permanent redirect). Added automatically when a published article's or
 * glossary term's slug changes (cms/hooks/redirectOnSlugChange.ts); admins can
 * also add them by hand. A redirect only applies where no page exists.
 */
export const Redirects: CollectionConfig = {
  slug: "redirects",
  admin: {
    group: "Settings",
    useAsTitle: "from",
    defaultColumns: ["from", "to", "updatedAt"],
    description:
      "Old addresses that forward to a new one. Added automatically when a published article's or glossary term's URL changes.",
  },
  access: {
    read: signedIn,
    create: adminsOnly,
    update: adminsOnly,
    delete: adminsOnly,
  },
  fields: [
    {
      name: "from",
      type: "text",
      required: true,
      unique: true,
      index: true,
      validate: validateFrom,
      hooks: { beforeValidate: [({ value }) => normalizePath(value) ?? value] },
      admin: { description: 'The old path, e.g. "/glossary/firs-vs-sirs".' },
    },
    {
      name: "to",
      type: "text",
      required: true,
      validate: validateLink,
      admin: { description: 'Where it goes: a path on this site, like "/glossary/nrs-vs-sirs", or a full link.' },
    },
  ],
  hooks: revalidateRedirectsHooks,
};
