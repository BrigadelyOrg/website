import { getImageProps } from "next/image";

import { PRODUCT_SCREENS, type ScreenName } from "@/content/productScreens";
import { cn } from "@/lib/utils";

import { PHOTO_QUALITY } from "./Photo";

type ProductScreenProps = {
  name: ScreenName;
  /** The width it is shown at. */
  sizes?: string;
  /** Another screen to show instead on phones, where a wide one would be too small to read. */
  phone?: ScreenName;
  priority?: boolean;
  className?: string;
};

/** A picture of Brigadely (content/productScreens.ts), as wide as its parent. */
export default function ProductScreen({ name, sizes = "24rem", phone, priority = false, className }: ProductScreenProps) {
  const screen = PRODUCT_SCREENS[name];
  const { props } = getImageProps({ ...screen, sizes, quality: PHOTO_QUALITY, loading: priority ? "eager" : "lazy" });
  const narrow = phone && getImageProps({ ...PRODUCT_SCREENS[phone], sizes: "100vw", quality: PHOTO_QUALITY }).props;
  return (
    <picture>
      {narrow && <source media="(max-width: 639px)" srcSet={narrow.srcSet} sizes={narrow.sizes} width={narrow.width} height={narrow.height} />}
      <img {...props} alt={screen.alt} className={cn("block h-auto w-full rounded-lg", className)} />
    </picture>
  );
}
