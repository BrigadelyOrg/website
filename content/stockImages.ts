/**
 * Photos in /public/img/stock, all free to use under the Pexels licence
 * (https://www.pexels.com/license/): no attribution needed, but the source of
 * each one is kept here. They are models, not Brigadely customers or staff, so
 * never put a name, a quote or a company beside one.
 *
 * Every photo is 3840 px on its long side, scaled down from a larger original
 * (never up). Show them with components/pages/Photo.tsx, which keeps them sharp on
 * high-density screens. To add one: download the original, resize its long
 * side to 3840 px, and record it here.
 *
 * The seed script uploads the solution page photos to the CMS media library;
 * the CMS image, when set, always wins.
 */
export type StockImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** The face (or subject) to keep in view when the photo is cropped, as an object-position. */
  focus: string;
  source: string;
};

export const STOCK_IMAGES = {
  healthcare: {
    src: "/img/stock/healthcare.jpg",
    alt: "A smiling nurse in green scrubs with a stethoscope",
    width: 2563,
    height: 3840,
    focus: "50% 25%",
    source: "https://www.pexels.com/photo/18844981/",
  },
  schools: {
    src: "/img/stock/schools.jpg",
    alt: "Pupils in school uniform writing at their desks in a classroom",
    width: 3840,
    height: 2560,
    focus: "45% 50%",
    source: "https://www.pexels.com/photo/28593055/",
  },
  "accounting-firms": {
    src: "/img/stock/accounting-firms.jpg",
    alt: "An accountant at a desk with a laptop, a notebook and reference books",
    width: 3840,
    height: 2608,
    focus: "60% 40%",
    source: "https://www.pexels.com/photo/3884406/",
  },
  "finance-teams": {
    src: "/img/stock/finance-teams.jpg",
    alt: "A finance manager working on a laptop in an office",
    width: 3840,
    height: 2560,
    focus: "75% 30%",
    source: "https://www.pexels.com/photo/5668845/",
  },
  "hr-teams": {
    src: "/img/stock/hr-teams.jpg",
    alt: "Colleagues gathered around a laptop in an office meeting",
    width: 3840,
    height: 2560,
    focus: "40% 50%",
    source: "https://www.pexels.com/photo/3869649/",
  },
  founders: {
    src: "/img/stock/founders.jpg",
    alt: "A founder working on a laptop at a wooden desk",
    width: 3840,
    height: 2560,
    focus: "50% 30%",
    source: "https://www.pexels.com/photo/5792871/",
  },
  "payroll-lead": {
    src: "/img/stock/payroll-lead.jpg",
    alt: "A payroll manager smiling at a desk with a laptop, notebooks and flowers",
    width: 3840,
    height: 2563,
    focus: "30% 50%",
    source: "https://www.pexels.com/photo/20209020/",
  },
  "compliance-officer": {
    src: "/img/stock/compliance-officer.jpg",
    alt: "A finance officer in a shirt and tie, signing papers at a desk",
    width: 3840,
    height: 2560,
    focus: "62% 40%",
    source: "https://www.pexels.com/photo/10376252/",
  },
  freelancer: {
    src: "/img/stock/freelancer.jpg",
    alt: "A freelancer laughing on a phone call, laptop open",
    width: 3840,
    height: 2560,
    focus: "58% 30%",
    source: "https://www.pexels.com/photo/6457554/",
  },
  "field-staff": {
    src: "/img/stock/field-staff.jpg",
    alt: "A smiling member of staff holding up a phone",
    width: 3840,
    height: 2560,
    focus: "50% 40%",
    source: "https://www.pexels.com/photo/30677594/",
  },
  supplier: {
    src: "/img/stock/supplier.jpg",
    alt: "A supplier smiling in a stockroom, filling in an order form",
    width: 3840,
    height: 2560,
    focus: "52% 30%",
    source: "https://www.pexels.com/photo/6169652/",
  },
  "staff-laptop": {
    src: "/img/stock/staff-laptop.jpg",
    alt: "A member of staff smiling at a desk with a laptop and phone",
    width: 3840,
    height: 2560,
    focus: "50% 45%",
    source: "https://www.pexels.com/photo/10375901/",
  },
  cfo: {
    src: "/img/stock/cfo.jpg",
    alt: "A finance director in a tweed blazer, arms folded",
    width: 2560,
    height: 3840,
    focus: "50% 25%",
    source: "https://www.pexels.com/photo/9304685/",
  },
  "founder-portrait": {
    src: "/img/stock/founder-portrait.jpg",
    alt: "A founder in a white shirt and black tie, smiling at a desk",
    width: 2560,
    height: 3840,
    focus: "50% 48%",
    source: "https://www.pexels.com/photo/36551042/",
  },
  "creative-director": {
    src: "/img/stock/creative-director.jpg",
    alt: "A creative director in a brown blazer and red polo neck",
    width: 2560,
    height: 3840,
    focus: "50% 35%",
    source: "https://www.pexels.com/photo/4600300/",
  },
  "restaurant-owner": {
    src: "/img/stock/restaurant-owner.jpg",
    alt: "A restaurant owner in an apron, smiling, arms folded",
    width: 3840,
    height: 2560,
    focus: "48% 45%",
    source: "https://www.pexels.com/photo/3800556/",
  },
  "finance-manager": {
    src: "/img/stock/finance-manager.jpg",
    alt: "A finance manager in a blue shirt, smiling in an office",
    width: 3840,
    height: 2560,
    focus: "38% 30%",
    source: "https://www.pexels.com/photo/10031281/",
  },
} as const satisfies Record<string, StockImage>;

export type StockKey = keyof typeof STOCK_IMAGES;
