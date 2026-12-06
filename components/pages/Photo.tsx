import Image from "next/image";

import { STOCK_IMAGES, type StockKey } from "@/content/stockImages";
import { cn } from "@/lib/utils";

/** Photos of people are served at this quality (allowed in next.config.mjs). */
export const PHOTO_QUALITY = 90;

/**
 * `sizes` for a photo that is cropped to fill its box. A wide photo in a tall
 * box is drawn wider than the box and trimmed at the sides, so going by the
 * box's width would fetch too small a file and stretch it. This scales each
 * width in `sizes` by how much wider than the box the photo is drawn.
 * Aspects are width divided by height.
 */
export function coverSizes(sizes: string, photoAspect: number, boxAspect: number): string {
  const scale = Math.round((photoAspect / boxAspect) * 100) / 100;
  if (!(scale > 1)) return sizes;
  return sizes
    .split(",")
    .map((part) => {
      const [, condition = "", width] = part.trim().match(/^(\(.*\)\s+)?(.+)$/) ?? [];
      return `${condition}calc(${width} * ${scale})`;
    })
    .join(", ");
}

type PhotoProps = {
  name: StockKey;
  /** The width of the box it fills, e.g. "(min-width: 960px) 50vw, 100vw". */
  sizes: string;
  /** The box's width divided by its height (roughly; the narrowest if it varies). */
  aspect: number;
  /** Pass "" when nearby text already says what the photo shows, or it is only decoration. */
  alt?: string;
  /** Overrides the photo's usual crop (an object-position). */
  focus?: string;
  priority?: boolean;
  className?: string;
};

/** A stock photo filling its (relative, sized) parent, cropped around the person's face and sharp at any density. */
export default function Photo({ name, sizes, aspect, alt, focus, priority, className }: PhotoProps) {
  const image = STOCK_IMAGES[name];
  return (
    <Image
      src={image.src}
      alt={alt ?? image.alt}
      fill
      sizes={coverSizes(sizes, image.width / image.height, aspect)}
      quality={PHOTO_QUALITY}
      priority={priority}
      className={cn("object-cover", className)}
      style={{ objectPosition: focus ?? image.focus }}
    />
  );
}
