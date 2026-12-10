/**
 * Blog cover images: Brand Green with thin rings and the article's icon on a
 * glass tile, and the footer's colour bar along the bottom edge. Drawn as SVG and saved
 * as a 2400 × 1350 JPEG (16:9, what the CMS asks for), so no design tool or
 * image service is needed. The rings move a little from post to post, so two
 * covers side by side never look identical.
 */
import * as Lucide from "lucide-react";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";

const WIDTH = 2400;
const HEIGHT = 1350;
const TILE = 280;
const ICON = 132;

/** The bar along the bottom edge: the footer's ledger bar, in the category colours (components/Footer.jsx). */
const LEDGER_BAR = [
  { share: 62, color: "#EDB86E" },
  { share: 17, color: "#6F5C92" },
  { share: 12, color: "#C3A47E" },
  { share: 9, color: "#6CB798" },
];
const BAR_HEIGHT = 14;

type IconComponent = ComponentType<{ size?: number; strokeWidth?: number; color?: string; absoluteStrokeWidth?: boolean }>;

/** The lucide-react component for a name such as "PiggyBank", or null. */
export function iconFor(name: string): IconComponent | null {
  const icon = (Lucide as unknown as Record<string, unknown>)[name];
  return typeof icon === "object" || typeof icon === "function" ? (icon as IconComponent) : null;
}

/** A small, stable number from the slug (0 to 1), so a cover redraws the same every time. */
function seeded(slug: string, salt: number): number {
  let hash = 2166136261 ^ salt;
  for (const char of slug) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return ((hash >>> 0) % 10_000) / 10_000;
}

export async function renderCover({ slug, icon }: { slug: string; icon: string }): Promise<Buffer> {
  const Icon = iconFor(icon);
  if (!Icon) throw new Error(`Unknown lucide icon "${icon}"`);
  const jitter = (salt: number, range: number) => (seeded(slug, salt) - 0.5) * 2 * range;
  // Half the covers have the large rings on the left.
  const flip = seeded(slug, 1) < 0.5;
  const x = (value: number) => (flip ? WIDTH - value : value);
  const rings = [
    { cx: x(1950 + jitter(2, 120)), cy: 580 + jitter(3, 90), r: 1030 + jitter(4, 80) },
    { cx: x(1960 + jitter(5, 140)), cy: 400 + jitter(6, 80), r: 480 + jitter(7, 60) },
    { cx: x(380 + jitter(8, 120)), cy: 990 + jitter(9, 90), r: 530 + jitter(10, 60) },
  ];
  const iconSvg = renderToStaticMarkup(createElement(Icon, { size: ICON, strokeWidth: 1.6, color: "#FFFFFF" }));
  const tileX = (WIDTH - TILE) / 2;
  const tileY = (HEIGHT - TILE) / 2;
  let barX = 0;
  const bar = LEDGER_BAR.map(({ share, color }) => {
    const width = (WIDTH * share) / 100;
    const rect = `<rect x="${barX.toFixed(1)}" y="${HEIGHT - BAR_HEIGHT}" width="${width.toFixed(1)}" height="${BAR_HEIGHT}" fill="${color}"/>`;
    barX += width;
    return rect;
  }).join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#14A268"/>
      <stop offset="0.5" stop-color="#0A8754"/>
      <stop offset="1" stop-color="#05603B"/>
    </linearGradient>
    <radialGradient id="light" cx="${flip ? 0.85 : 0.15}" cy="0.05" r="0.75">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#9DDCBF" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#9DDCBF" stop-opacity="0"/>
    </radialGradient>
    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="26"/>
    </filter>
    <!-- The shadow shows only outside the tile, so the glass stays clear. -->
    <mask id="outside-tile" maskUnits="userSpaceOnUse" x="0" y="0" width="${WIDTH}" height="${HEIGHT}">
      <rect width="${WIDTH}" height="${HEIGHT}" fill="#FFFFFF"/>
      <rect x="${tileX}" y="${tileY}" width="${TILE}" height="${TILE}" rx="64" fill="#000000"/>
    </mask>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#light)"/>
  ${rings.map((ring) => `<circle cx="${ring.cx.toFixed(0)}" cy="${ring.cy.toFixed(0)}" r="${ring.r.toFixed(0)}" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="3"/>`).join("\n  ")}
  <circle cx="${WIDTH / 2}" cy="${HEIGHT / 2}" r="560" fill="url(#glow)"/>
  <rect x="${tileX}" y="${tileY + 22}" width="${TILE}" height="${TILE}" rx="64" fill="#03341F" fill-opacity="0.35" filter="url(#shadow)" mask="url(#outside-tile)"/>
  <rect x="${tileX}" y="${tileY}" width="${TILE}" height="${TILE}" rx="64" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="2"/>
  <g transform="translate(${(WIDTH - ICON) / 2} ${(HEIGHT - ICON) / 2})">${iconSvg}</g>
  ${bar}
</svg>`;

  return sharp(Buffer.from(svg)).jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
}
