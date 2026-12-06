import type { Post } from "@/payload-types";

type Content = Post["content"];

/**
 * Splits an article's content after its introduction: everything before the
 * first heading (or, with no heading, after the first two paragraphs). The two
 * parts share the original nodes, so anchor ids keyed on them still apply.
 * Returns null when there's no introduction to split off.
 */
export function splitIntro(content: Content): { intro: Content; rest: Content } | null {
  const children = content.root.children;
  let at = children.findIndex((node) => node.type === "heading");
  if (at === -1) at = Math.min(2, children.length);
  if (at <= 0 || at >= children.length) return null;
  const part = (nodes: typeof children): Content => ({ ...content, root: { ...content.root, children: nodes } });
  return { intro: part(children.slice(0, at)), rest: part(children.slice(at)) };
}
