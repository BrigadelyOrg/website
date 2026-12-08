import type { Post } from "@/payload-types";

// View models for the public blog: only what the pages render, so the client
// bundle never receives rich-text JSON, author emails or other CMS internals.

export type BlogImage = {
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
  /** The 1200 × 630 crop for link previews; only on images uploaded since it was added. */
  og: { url: string; width: number; height: number } | null;
};

export type BlogCategory = {
  id: number;
  title: string;
  slug: string;
};

export type BlogAuthor = {
  name: string;
  roleTitle: string | null;
  /** For "About the author"; written in the third person. */
  bio: string | null;
  avatar: BlogImage | null;
};

export type BlogFaq = {
  question: string;
  answer: string;
};

/** A post as shown on cards (/blog grid and "Related articles"). */
export type BlogPostCard = {
  id: number;
  slug: string;
  title: string;
  publishedDate: string;
  coverImage: BlogImage | null;
  authorName: string;
  category: BlogCategory | null;
  /** content/pillars.ts value, or null. */
  pillar: string | null;
};

/** A full post for /blog/[slug]. */
export type BlogPost = Omit<BlogPostCard, "authorName"> & {
  excerpt: string;
  readTime: number;
  keyTakeaways: string[];
  content: Post["content"];
  faqs: BlogFaq[];
  author: BlogAuthor | null;
  updatedAt: string;
  /** Adds the mobile trial bar and the one-time email prompt. */
  buyerIntent: boolean;
  meta: {
    keywords: string[];
    title: string | null;
    description: string | null;
    image: BlogImage | null;
  };
};

export type BlogSitemapEntry = {
  slug: string;
  updatedAt: string;
};
