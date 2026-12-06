/**
 * Stock photos in /public/img/stock, all free to use under the Pexels licence
 * (https://www.pexels.com/license/): no attribution needed, but the source of
 * each one is kept here. The seed script uploads the solution page photos to
 * the CMS media library; the CMS image, when set, always wins.
 */
export type StockImage = { src: string; alt: string; width: number; height: number; source: string };

export const STOCK_IMAGES = {
  home: {
    src: "/img/stock/home.jpg",
    alt: "A business owner smiling while she works on a laptop",
    width: 1800,
    height: 1202,
    source: "https://www.pexels.com/photo/1181352/",
  },
  healthcare: {
    src: "/img/stock/healthcare.jpg",
    alt: "A smiling nurse in green scrubs with a stethoscope",
    width: 1201,
    height: 1800,
    source: "https://www.pexels.com/photo/18844981/",
  },
  schools: {
    src: "/img/stock/schools.jpg",
    alt: "Pupils in school uniform writing at their desks in a classroom",
    width: 1800,
    height: 1200,
    source: "https://www.pexels.com/photo/28593055/",
  },
  "accounting-firms": {
    src: "/img/stock/accounting-firms.jpg",
    alt: "An accountant at her desk with a laptop, a notebook and reference books",
    width: 1800,
    height: 1223,
    source: "https://www.pexels.com/photo/3884406/",
  },
  "finance-teams": {
    src: "/img/stock/finance-teams.jpg",
    alt: "A finance manager working on a laptop in an office",
    width: 1800,
    height: 1200,
    source: "https://www.pexels.com/photo/5668845/",
  },
  "hr-teams": {
    src: "/img/stock/hr-teams.jpg",
    alt: "Colleagues gathered around a laptop in an office meeting",
    width: 1800,
    height: 1200,
    source: "https://www.pexels.com/photo/3869649/",
  },
  founders: {
    src: "/img/stock/founders.jpg",
    alt: "A founder working on a laptop at his desk",
    width: 1800,
    height: 1200,
    source: "https://www.pexels.com/photo/5792871/",
  },
} as const satisfies Record<string, StockImage>;
