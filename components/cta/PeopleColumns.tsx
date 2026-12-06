import Photo from "@/components/pages/Photo";
import { GLASS_PILL, StateDot } from "@/components/pages/styles";
import type { StockKey } from "@/content/stockImages";
import { cn } from "@/lib/utils";

type Tile = { name: StockKey; /** Tailwind class and the same shape as a number. */ shape: string; aspect: number; focus?: string };

/**
 * Who goes where. The band trims the top of the first row and the bottom of
 * the last, so the first row has portraits with the face low in the tile and
 * the last row faces that are high in it. Shapes differ, so the columns never
 * line up. The middle of the middle column is the page's `lead`.
 */
const TILES: Tile[][] = [
  [
    { name: "healthcare", shape: "aspect-square", aspect: 1, focus: "50% 8%" },
    { name: "finance-manager", shape: "aspect-[4/5]", aspect: 0.8 },
    { name: "freelancer", shape: "aspect-[5/6]", aspect: 0.83 },
  ],
  [
    { name: "founder-portrait", shape: "aspect-[5/6]", aspect: 0.83, focus: "50% 20%" },
    { name: "restaurant-owner", shape: "aspect-[4/5]", aspect: 0.8 },
    { name: "cfo", shape: "aspect-square", aspect: 1, focus: "50% 22%" },
  ],
  [
    { name: "creative-director", shape: "aspect-[4/5]", aspect: 0.8, focus: "50% 0%" },
    { name: "supplier", shape: "aspect-square", aspect: 1 },
    { name: "founders", shape: "aspect-[4/5]", aspect: 0.8 },
  ],
];
/** Each column sits at its own height and drifts its own way as the page scrolls (globals.css). */
const COLUMNS = [
  { offset: "-translate-y-[44%]", drift: "people-drift-up" },
  { offset: "-translate-y-[48%]", drift: "people-drift-down" },
  { offset: "-translate-y-[45%]", drift: "people-drift-up" },
];

/** The tiles with `lead` in the middle, changing places with the restaurant owner. */
const withLead = (lead: StockKey): Tile[][] =>
  TILES.map((column, c) =>
    column.map((tile, r) => {
      if (c === 1 && r === 1) return lead === tile.name ? tile : { ...tile, name: lead };
      return tile.name === lead ? { ...tile, name: "restaurant-owner", focus: undefined } : tile;
    }),
  );

/**
 * The people in the closing band: three columns of portraits running off its
 * top and bottom edges, with the page's `lead` in the very middle, moving
 * gently against each other with the page's scroll. Nothing moves by itself,
 * and not at all with reduced motion. The photos are models, so they carry no
 * names; the two status pills are the product's own. Fills its parent.
 */
export default function PeopleColumns({ lead = "restaurant-owner" }: { lead?: StockKey }) {
  return (
    <div
      role="img"
      aria-label="Portraits of people who run and work in businesses, among them a restaurant owner, a nurse, a supplier and a finance director"
      className="absolute inset-0"
    >
      <div aria-hidden="true" className="grid h-full grid-cols-3 gap-3 sm:gap-4">
        {withLead(lead).map((tiles, column) => (
          <div key={column} className="relative">
            <div className={cn("absolute inset-x-0 top-1/2", COLUMNS[column].offset)}>
              <div className={cn("space-y-3 sm:space-y-4", COLUMNS[column].drift)}>
                {tiles.map((tile, row) => (
                  <div key={tile.name} className={cn("relative overflow-hidden rounded-xl bg-primary-dark", tile.shape)}>
                    <Photo name={tile.name} alt="" focus={tile.focus} sizes="(min-width: 1280px) 14rem, (min-width: 960px) 18vw, 33vw" aspect={tile.aspect} />
                    {/* Low on the two middle tiles, clear of the faces. */}
                    {row === 1 && column !== 0 && (
                      <p className={cn(GLASS_PILL, "absolute bottom-3 left-3 max-sm:hidden")}>
                        <StateDot />
                        {column === 1 ? "Salary paid" : "Invoice paid"}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
