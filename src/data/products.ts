export type StockBySize = { [size: string]: number };

export type CoutureView = {
  src: string;
  label: string;
  focus?: [number, number];
  zoom?: number;
};

export type CoutureVariant = {
  name: string;
  backdropWord: string;
  swatch: string;
  tint: string;
  src: string;
  gallery?: CoutureView[];
  soldOut?: string[];
  stock?: StockBySize;
};

export type CoutureSize = {
  label: string;
  soldOut?: boolean;
  price?: number;
  stock?: number;
};

export type GarmentProduct = {
  id: number;
  slug: string;
  name: string;
  price: number;
  priceFormatted: string;
  category: 'clothing' | 'accessories';
  categoryLabel: string;
  lookNumber: number;
  lookName: string;
  image: string;
  lookImage: string;
  eyebrow: string;
  description: string;
  fabric: string;
  fit: string;
  craft: string;
  care: string;
  delivery: string;
  modelNote: string;
  variants: CoutureVariant[];
  sizes: CoutureSize[];
};

const IT = '/hero/items/';
const LK = '/hero/looks/';

function buildClothingViews(itemSrc: string, lookSrc: string): CoutureView[] {
  return [
    { label: 'Studio Piece', src: itemSrc },
    { label: 'Runway Look', src: lookSrc },
    { label: 'Upper & Neckline', src: itemSrc, focus: [0.5, 0.24], zoom: 1.85 },
    { label: 'Fabric & Drape', src: itemSrc, focus: [0.5, 0.52], zoom: 1.9 },
    { label: 'Hem & Finish', src: itemSrc, focus: [0.5, 0.8], zoom: 1.85 },
  ];
}

function buildAccessoryViews(itemSrc: string, lookSrc: string): CoutureView[] {
  return [
    { label: 'Studio Object', src: itemSrc },
    { label: 'Runway Styling', src: lookSrc },
    { label: 'Hardware Detail', src: itemSrc, focus: [0.5, 0.45], zoom: 1.9 },
    { label: 'Surface Finish', src: itemSrc, focus: [0.46, 0.62], zoom: 1.8 },
  ];
}

export const SIZE_GUIDE_ROWS = [
  { size: 'XS', bust: '80 – 84 cm', waist: '62 – 66 cm', hip: '88 – 92 cm', length: '142 cm' },
  { size: 'S', bust: '84 – 88 cm', waist: '66 – 70 cm', hip: '92 – 96 cm', length: '143 cm' },
  { size: 'M', bust: '88 – 93 cm', waist: '70 – 75 cm', hip: '96 – 101 cm', length: '144 cm' },
  { size: 'L', bust: '93 – 99 cm', waist: '75 – 81 cm', hip: '101 – 107 cm', length: '145 cm' },
  { size: 'XL', bust: '99 – 105 cm', waist: '81 – 87 cm', hip: '107 – 113 cm', length: '146 cm' },
  { size: 'XXL', bust: '105 – 112 cm', waist: '87 – 94 cm', hip: '113 – 120 cm', length: '147 cm' },
];

export const GARMENT_PRODUCTS: GarmentProduct[] = [
  {
    id: 0,
    slug: 'feather-jacket',
    name: 'Feather Jacket',
    price: 2900,
    priceFormatted: '$2,900',
    category: 'clothing',
    categoryLabel: 'Suits · Outerwear',
    lookNumber: 15,
    lookName: 'Silver Satin & Feather',
    image: `${IT}feather_jacket.webp`,
    lookImage: `${LK}look1.webp`,
    eyebrow: 'Look 15 · Runway Outerwear',
    description:
      'Hand-applied ostrich plume trim layered over structured silk organza. Tailored for weightless volume across the shoulders with an effortless open drape.',
    fabric: '100% Mulberry Silk Organza · Ostrich Feather Trim · Silk Habotai Lining',
    fit: 'Relaxed cropped silhouette · True to size',
    craft: '38 hours of hand-plume placement in our Paris atelier',
    care: 'Specialist couture dry clean only · Store flat in breathable garment bag',
    delivery: 'Complimentary insured courier · 2–4 business days',
    modelNote: 'Model is 177 cm and wears size S',
    variants: [
      {
        name: 'Silver Mist',
        backdropWord: 'SILVER MIST',
        swatch: '#d6d9df',
        tint: '#d9dde3',
        src: `${IT}feather_jacket.webp`,
        gallery: buildClothingViews(`${IT}feather_jacket.webp`, `${LK}look1.webp`),
        stock: { XS: 4, S: 5, M: 2, L: 3, XL: 2, XXL: 1 },
      },
      {
        name: 'Look 15 Styling',
        backdropWord: 'LOOK 15',
        swatch: '#e8dfd8',
        tint: '#e6ddd5',
        src: `${LK}look1.webp`,
        gallery: buildClothingViews(`${LK}look1.webp`, `${IT}feather_jacket.webp`),
        stock: { XS: 3, S: 4, M: 2, L: 2, XL: 1, XXL: 0 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 4 },
      { label: 'S', stock: 5 },
      { label: 'M', stock: 2 },
      { label: 'L', stock: 3 },
      { label: 'XL', stock: 2 },
      { label: 'XXL', stock: 1 },
    ],
  },
  {
    id: 1,
    slug: 'satin-tailored-jumpsuit',
    name: 'Satin Tailored Jumpsuit',
    price: 1450,
    priceFormatted: '$1,450',
    category: 'clothing',
    categoryLabel: 'Suits · Tailoring',
    lookNumber: 15,
    lookName: 'Silver Satin & Feather',
    image: `${IT}satin_jumpsuit.webp`,
    lookImage: `${LK}look1.webp`,
    eyebrow: 'Look 15 · Tailored Suiting',
    description:
      'Cut on the bias from liquid-drape double satin, featuring sharp waist darts and elongated wide-leg trousers engineered for clean architectural movement.',
    fabric: '100% Heavyweight Italian Silk Satin · Concealed Back Zip',
    fit: 'High-waisted tailored bodice, wide fluid leg · True to size',
    craft: 'Precision-pressed French seams in our Milan tailoring studio',
    care: 'Dry clean only · Low steam on reverse side',
    delivery: 'Complimentary insured courier · 2–4 business days',
    modelNote: 'Model is 177 cm and wears size S',
    variants: [
      {
        name: 'Moonlight Satin',
        backdropWord: 'MOONLIGHT',
        swatch: '#cfd4dc',
        tint: '#d9dde4',
        src: `${IT}satin_jumpsuit.webp`,
        gallery: buildClothingViews(`${IT}satin_jumpsuit.webp`, `${LK}look1.webp`),
        stock: { XS: 5, S: 6, M: 3, L: 2, XL: 2, XXL: 1 },
      },
      {
        name: 'Look 15 Styling',
        backdropWord: 'LOOK 15',
        swatch: '#e8dfd8',
        tint: '#e6ddd5',
        src: `${LK}look1.webp`,
        gallery: buildClothingViews(`${LK}look1.webp`, `${IT}satin_jumpsuit.webp`),
        stock: { XS: 4, S: 4, M: 3, L: 2, XL: 1, XXL: 1 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 5 },
      { label: 'S', stock: 6 },
      { label: 'M', stock: 3 },
      { label: 'L', stock: 2 },
      { label: 'XL', stock: 2 },
      { label: 'XXL', stock: 1 },
    ],
  },
  {
    id: 2,
    slug: 'gold-halter-gown',
    name: 'Gold Halter Gown',
    price: 2200,
    priceFormatted: '$2,200',
    category: 'clothing',
    categoryLabel: 'Kurtas & Evening',
    lookNumber: 16,
    lookName: 'Champagne Halter Gown',
    image: `${IT}gold_halter_gown.webp`,
    lookImage: `${LK}look2.webp`,
    eyebrow: 'Look 16 · Evening Couture',
    description:
      'Sculpted halter neckline flowing into a floor-sweeping column of luminous champagne charmeuse. Minimalist seam lines allow the silk to catch daylight and candlelit warmth alike.',
    fabric: '100% Como Silk Charmeuse · Bias-Cut Construction',
    fit: 'Slim halter bodice with fluid bias drape · Take your usual size',
    craft: 'Hand-rolled hem and internal silk stay in Paris',
    care: 'Specialist dry clean only · Hang on padded silk hanger',
    delivery: 'Complimentary insured courier · Ships with garment cover',
    modelNote: 'Model is 178 cm and wears size S',
    variants: [
      {
        name: 'Champagne Gold',
        backdropWord: 'CHAMPAGNE',
        swatch: '#d9c39b',
        tint: '#e7dac2',
        src: `${IT}gold_halter_gown.webp`,
        gallery: buildClothingViews(`${IT}gold_halter_gown.webp`, `${LK}look2.webp`),
        stock: { XS: 3, S: 5, M: 4, L: 2, XL: 1, XXL: 1 },
      },
      {
        name: 'Look 16 Styling',
        backdropWord: 'LOOK 16',
        swatch: '#e8dfd6',
        tint: '#ebe3da',
        src: `${LK}look2.webp`,
        gallery: buildClothingViews(`${LK}look2.webp`, `${IT}gold_halter_gown.webp`),
        stock: { XS: 2, S: 4, M: 3, L: 2, XL: 1, XXL: 0 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 3 },
      { label: 'S', stock: 5 },
      { label: 'M', stock: 4 },
      { label: 'L', stock: 2 },
      { label: 'XL', stock: 1 },
      { label: 'XXL', stock: 1 },
    ],
  },
  {
    id: 3,
    slug: 'gold-waist-belt',
    name: 'Gold Waist Belt',
    price: 420,
    priceFormatted: '$420',
    category: 'accessories',
    categoryLabel: 'Kurtas · Accessories',
    lookNumber: 16,
    lookName: 'Champagne Halter Gown',
    image: `${IT}gold_belt.webp`,
    lookImage: `${LK}look2.webp`,
    eyebrow: 'Look 16 · Sculpted Hardware',
    description:
      'Brushed brass architectural waist cinch shaped by hand to echo draped folds. Designed to anchor bias-cut gowns, sarees, and fluid outerwear.',
    fabric: 'Hand-Cast Brushed Brass · Soft Nappa Calfskin Inner Lining',
    fit: 'Adjustable micro-clasp · Sized XS to XXL',
    craft: 'Cast and hand-burnished in northern Italy',
    care: 'Wipe with dry soft cloth · Store in velvet dust pouch',
    delivery: 'Complimentary express dispatch · 2 business days',
    modelNote: 'Worn at the natural waist over Look 16',
    variants: [
      {
        name: 'Brushed Gold',
        backdropWord: 'BURNISHED',
        swatch: '#d1b075',
        tint: '#e5d4b7',
        src: `${IT}gold_belt.webp`,
        gallery: buildAccessoryViews(`${IT}gold_belt.webp`, `${LK}look2.webp`),
        stock: { XS: 6, S: 8, M: 7, L: 4, XL: 3, XXL: 2 },
      },
      {
        name: 'Look 16 Styling',
        backdropWord: 'LOOK 16',
        swatch: '#e6dcd2',
        tint: '#ebe3da',
        src: `${LK}look2.webp`,
        gallery: buildAccessoryViews(`${LK}look2.webp`, `${IT}gold_belt.webp`),
        stock: { XS: 4, S: 6, M: 5, L: 3, XL: 2, XXL: 1 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 6 },
      { label: 'S', stock: 8 },
      { label: 'M', stock: 7 },
      { label: 'L', stock: 4 },
      { label: 'XL', stock: 3 },
      { label: 'XXL', stock: 2 },
    ],
  },
  {
    id: 4,
    slug: 'sage-organza-dress',
    name: 'Sage Organza Dress',
    price: 2350,
    priceFormatted: '$2,350',
    category: 'clothing',
    categoryLabel: 'Sarees & Draped Silks',
    lookNumber: 17,
    lookName: 'Sage Organza Dress',
    image: `${IT}sage_organza_dress.webp`,
    lookImage: `${LK}look3.webp`,
    eyebrow: 'Look 17 · Pleated Organza',
    description:
      'Translucent layers of hand-pleated celadon organza suspended over a matte silk slip. Light passes through each micro-fold to create luminous depth in motion.',
    fabric: '100% Crisp Silk Organza · Detachable Silk Crepe Slip',
    fit: 'Defined waist with airy tiered skirt · True to size',
    craft: '320 hours of sunray pleating and hand-finishing',
    care: 'Specialist dry clean only · Never press directly on pleats',
    delivery: 'Complimentary insured courier · Includes couture box',
    modelNote: 'Model is 176 cm and wears size S',
    variants: [
      {
        name: 'Celadon Sage',
        backdropWord: 'CELADON',
        swatch: '#b9c6b4',
        tint: '#d6dfd2',
        src: `${IT}sage_organza_dress.webp`,
        gallery: buildClothingViews(`${IT}sage_organza_dress.webp`, `${LK}look3.webp`),
        stock: { XS: 3, S: 4, M: 2, L: 3, XL: 2, XXL: 0 },
      },
      {
        name: 'Look 17 Styling',
        backdropWord: 'LOOK 17',
        swatch: '#e0e3dc',
        tint: '#e3e6df',
        src: `${LK}look3.webp`,
        gallery: buildClothingViews(`${LK}look3.webp`, `${IT}sage_organza_dress.webp`),
        stock: { XS: 2, S: 3, M: 2, L: 2, XL: 1, XXL: 0 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 3 },
      { label: 'S', stock: 4 },
      { label: 'M', stock: 2 },
      { label: 'L', stock: 3 },
      { label: 'XL', stock: 2 },
      { label: 'XXL', soldOut: true, stock: 0 },
    ],
  },
  {
    id: 5,
    slug: 'pearl-evening-clutch',
    name: 'Pearl Evening Clutch',
    price: 980,
    priceFormatted: '$980',
    category: 'accessories',
    categoryLabel: 'Sarees · Evening Objects',
    lookNumber: 17,
    lookName: 'Sage Organza Dress',
    image: `${IT}pearl_clutch.webp`,
    lookImage: `${LK}look3.webp`,
    eyebrow: 'Look 17 · Atelier Object',
    description:
      'Minaudière frame dressed in luminous freshwater pearl finish and satin gussets. Sized for evening essentials with a concealed magnetic clasp.',
    fabric: 'Resin Pearl Lacquer · Silk Satin Interior · Brushed Palladium Clasp',
    fit: 'Compact evening silhouette · 19 × 11 × 5 cm',
    craft: 'Hand-assembled and polished in Milan',
    care: 'Buff gently with dry microfiber cloth · Avoid moisture',
    delivery: 'Complimentary insured courier · Ships in linen presentation box',
    modelNote: 'Carried in Look 17 alongside the Sage Organza Dress',
    variants: [
      {
        name: 'Mother of Pearl',
        backdropWord: 'PEARL',
        swatch: '#eae4dc',
        tint: '#ece6de',
        src: `${IT}pearl_clutch.webp`,
        gallery: buildAccessoryViews(`${IT}pearl_clutch.webp`, `${LK}look3.webp`),
        stock: { XS: 5, S: 5, M: 5, L: 4, XL: 3, XXL: 2 },
      },
      {
        name: 'Look 17 Styling',
        backdropWord: 'LOOK 17',
        swatch: '#d5ddd2',
        tint: '#dce3d9',
        src: `${LK}look3.webp`,
        gallery: buildAccessoryViews(`${LK}look3.webp`, `${IT}pearl_clutch.webp`),
        stock: { XS: 3, S: 4, M: 4, L: 3, XL: 2, XXL: 1 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 5 },
      { label: 'S', stock: 5 },
      { label: 'M', stock: 5 },
      { label: 'L', stock: 4 },
      { label: 'XL', stock: 3 },
      { label: 'XXL', stock: 2 },
    ],
  },
  {
    id: 6,
    slug: 'billow-sleeve-blouse',
    name: 'Billow Sleeve Blouse',
    price: 860,
    priceFormatted: '$860',
    category: 'clothing',
    categoryLabel: 'Dresses & Separates',
    lookNumber: 18,
    lookName: 'Blush Billow Ensemble',
    image: `${IT}billow_blouse.webp`,
    lookImage: `${LK}look4.webp`,
    eyebrow: 'Look 18 · Silk Separates',
    description:
      'Generously gathered raglan sleeves taper into crisp buttoned cuffs in rosewater silk georgette. Designed to drape softly over structured skirts or tailored trousers.',
    fabric: '100% Sheer Silk Georgette · Mother-of-Pearl Cuff Buttons',
    fit: 'Voluminous blouson sleeve with softly shaped hem · True to size',
    craft: 'French seams throughout for translucent lightness',
    care: 'Dry clean only · Gentle vertical steam',
    delivery: 'Complimentary insured courier · 2–4 business days',
    modelNote: 'Model is 177 cm and wears size S',
    variants: [
      {
        name: 'Rosewater Blush',
        backdropWord: 'ROSEWATER',
        swatch: '#e4c7c4',
        tint: '#ebd7d4',
        src: `${IT}billow_blouse.webp`,
        gallery: buildClothingViews(`${IT}billow_blouse.webp`, `${LK}look4.webp`),
        stock: { XS: 4, S: 6, M: 4, L: 3, XL: 2, XXL: 1 },
      },
      {
        name: 'Look 18 Styling',
        backdropWord: 'LOOK 18',
        swatch: '#e8d8d5',
        tint: '#ecdfdc',
        src: `${LK}look4.webp`,
        gallery: buildClothingViews(`${LK}look4.webp`, `${IT}billow_blouse.webp`),
        stock: { XS: 3, S: 5, M: 3, L: 2, XL: 2, XXL: 1 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 4 },
      { label: 'S', stock: 6 },
      { label: 'M', stock: 4 },
      { label: 'L', stock: 3 },
      { label: 'XL', stock: 2 },
      { label: 'XXL', stock: 1 },
    ],
  },
  {
    id: 7,
    slug: 'satin-mermaid-skirt',
    name: 'Satin Mermaid Skirt',
    price: 740,
    priceFormatted: '$740',
    category: 'clothing',
    categoryLabel: 'Dresses & Separates',
    lookNumber: 18,
    lookName: 'Blush Billow Ensemble',
    image: `${IT}satin_skirt.webp`,
    lookImage: `${LK}look4.webp`,
    eyebrow: 'Look 18 · Bias Tailoring',
    description:
      'High-waisted bias-cut maxi skirt that skims the hip before flaring into a subtle fishtail sweep. Unlined internal facing eliminates bulk along the waist.',
    fabric: '100% Double-Faced Silk Crepe Satin',
    fit: 'High rise, skims the hip with flared hem · True to size',
    craft: '45-degree true bias cut for natural elasticity and drape',
    care: 'Dry clean only · Hang by internal silk loops',
    delivery: 'Complimentary insured courier · 2–4 business days',
    modelNote: 'Model is 177 cm and wears size S',
    variants: [
      {
        name: 'Blush Pearl',
        backdropWord: 'BLUSH SILK',
        swatch: '#e2c9c5',
        tint: '#ead9d6',
        src: `${IT}satin_skirt.webp`,
        gallery: buildClothingViews(`${IT}satin_skirt.webp`, `${LK}look4.webp`),
        stock: { XS: 4, S: 5, M: 3, L: 3, XL: 2, XXL: 1 },
      },
      {
        name: 'Look 18 Styling',
        backdropWord: 'LOOK 18',
        swatch: '#e8d8d5',
        tint: '#ecdfdc',
        src: `${LK}look4.webp`,
        gallery: buildClothingViews(`${LK}look4.webp`, `${IT}satin_skirt.webp`),
        stock: { XS: 3, S: 4, M: 3, L: 2, XL: 1, XXL: 1 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 4 },
      { label: 'S', stock: 5 },
      { label: 'M', stock: 3 },
      { label: 'L', stock: 3 },
      { label: 'XL', stock: 2 },
      { label: 'XXL', stock: 1 },
    ],
  },
  {
    id: 8,
    slug: 'cream-double-breasted-coat',
    name: 'Cream Double-Breasted Coat',
    price: 1980,
    priceFormatted: '$1,980',
    category: 'clothing',
    categoryLabel: 'Loungewear · Outerwear',
    lookNumber: 19,
    lookName: 'Cream Coat & Rose Satin',
    image: `${IT}cream_coat.webp`,
    lookImage: `${LK}look5.webp`,
    eyebrow: 'Look 19 · Architectural Coat',
    description:
      'Sculpted double-face virgin wool coat with clean peak lapels and concealed horn buttons. Unstructured shoulder construction softens the long architectural line.',
    fabric: '100% Double-Face Virgin Wool · Silk Twill Sleeve Lining',
    fit: 'Relaxed longline tailored fit · Designed to layer over silk',
    craft: 'Hand-felled invisible seams in Milan',
    care: 'Specialist wool dry clean · Brush gently with soft garment brush',
    delivery: 'Complimentary insured courier · Ships with cedar hanger',
    modelNote: 'Model is 178 cm and wears size S',
    variants: [
      {
        name: 'Alabaster Cream',
        backdropWord: 'ALABASTER',
        swatch: '#ebe4da',
        tint: '#ede7df',
        src: `${IT}cream_coat.webp`,
        gallery: buildClothingViews(`${IT}cream_coat.webp`, `${LK}look5.webp`),
        stock: { XS: 3, S: 5, M: 3, L: 2, XL: 2, XXL: 1 },
      },
      {
        name: 'Look 19 Styling',
        backdropWord: 'LOOK 19',
        swatch: '#e5d4cf',
        tint: '#eadcd8',
        src: `${LK}look5.webp`,
        gallery: buildClothingViews(`${LK}look5.webp`, `${IT}cream_coat.webp`),
        stock: { XS: 2, S: 4, M: 3, L: 2, XL: 1, XXL: 1 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 3 },
      { label: 'S', stock: 5 },
      { label: 'M', stock: 3 },
      { label: 'L', stock: 2 },
      { label: 'XL', stock: 2 },
      { label: 'XXL', stock: 1 },
    ],
  },
  {
    id: 9,
    slug: 'satin-cowl-top',
    name: 'Satin Cowl Top',
    price: 690,
    priceFormatted: '$690',
    category: 'clothing',
    categoryLabel: 'Loungewear · Silk',
    lookNumber: 19,
    lookName: 'Cream Coat & Rose Satin',
    image: `${IT}satin_top.webp`,
    lookImage: `${LK}look5.webp`,
    eyebrow: 'Look 19 · Draped Silk',
    description:
      'Fluid bias-draped cowl camisole spun from liquid dusty-rose charmeuse. Weighted neckline folds hold their sculptural fall throughout the evening.',
    fabric: '100% Mulberry Silk Charmeuse',
    fit: 'Draped relaxed fit · True to size',
    craft: 'Single-piece bias drape with hand-rolled straps',
    care: 'Dry clean or cool hand wash in silk detergent',
    delivery: 'Complimentary insured courier · 2–4 business days',
    modelNote: 'Model is 178 cm and wears size S',
    variants: [
      {
        name: 'Dusty Rose',
        backdropWord: 'DUSTY ROSE',
        swatch: '#dcbab5',
        tint: '#e7cfcc',
        src: `${IT}satin_top.webp`,
        gallery: buildClothingViews(`${IT}satin_top.webp`, `${LK}look5.webp`),
        stock: { XS: 5, S: 6, M: 4, L: 3, XL: 2, XXL: 1 },
      },
      {
        name: 'Look 19 Styling',
        backdropWord: 'LOOK 19',
        swatch: '#e5d4cf',
        tint: '#eadcd8',
        src: `${LK}look5.webp`,
        gallery: buildClothingViews(`${LK}look5.webp`, `${IT}satin_top.webp`),
        stock: { XS: 3, S: 4, M: 3, L: 2, XL: 1, XXL: 1 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 5 },
      { label: 'S', stock: 6 },
      { label: 'M', stock: 4 },
      { label: 'L', stock: 3 },
      { label: 'XL', stock: 2 },
      { label: 'XXL', stock: 1 },
    ],
  },
  {
    id: 10,
    slug: 'pleated-satin-trousers',
    name: 'Pleated Satin Trousers',
    price: 1120,
    priceFormatted: '$1,120',
    category: 'clothing',
    categoryLabel: 'Loungewear · Tailoring',
    lookNumber: 19,
    lookName: 'Cream Coat & Rose Satin',
    image: `${IT}pink_trousers.webp`,
    lookImage: `${LK}look5.webp`,
    eyebrow: 'Look 19 · Tailored Trousers',
    description:
      'Deep twin front pleats fall into an elongated puddle-hem silhouette in rose-petal silk satin, finished with side-seam pockets and an interior horn-button tab.',
    fabric: '100% Heavy Silk Duchess Satin · Cupro Pocket Lining',
    fit: 'High-rise wide leg · Complimentary hem adjustment included',
    craft: 'Constructed with sartorial waistband canvas in Milan',
    care: 'Dry clean only · Hang from waistband clips',
    delivery: 'Complimentary insured courier · 2–4 business days',
    modelNote: 'Model is 178 cm and wears size S',
    variants: [
      {
        name: 'Petal Satin',
        backdropWord: 'PETAL SATIN',
        swatch: '#dfb9b6',
        tint: '#e9cfcd',
        src: `${IT}pink_trousers.webp`,
        gallery: buildClothingViews(`${IT}pink_trousers.webp`, `${LK}look5.webp`),
        stock: { XS: 4, S: 5, M: 4, L: 3, XL: 2, XXL: 1 },
      },
      {
        name: 'Look 19 Styling',
        backdropWord: 'LOOK 19',
        swatch: '#e5d4cf',
        tint: '#eadcd8',
        src: `${LK}look5.webp`,
        gallery: buildClothingViews(`${LK}look5.webp`, `${IT}pink_trousers.webp`),
        stock: { XS: 3, S: 4, M: 3, L: 2, XL: 1, XXL: 1 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 4 },
      { label: 'S', stock: 5 },
      { label: 'M', stock: 4 },
      { label: 'L', stock: 3 },
      { label: 'XL', stock: 2 },
      { label: 'XXL', stock: 1 },
    ],
  },
  {
    id: 11,
    slug: 'ivory-ruffle-ballgown',
    name: 'Ivory Ruffle Ballgown',
    price: 3200,
    priceFormatted: '$3,200',
    category: 'clothing',
    categoryLabel: 'Plus Sizes · Grand Couture',
    lookNumber: 20,
    lookName: 'Ivory Sculpted Ruffle',
    image: `${IT}ivory_ballgown.webp`,
    lookImage: `${LK}look6.webp`,
    eyebrow: 'Look 20 · Finale Couture',
    description:
      'Architectural cascade of hand-shaped ivory silk taffeta ruffles anchored onto a clean boned bodice. Designed to move effortlessly with cloud-like lightness.',
    fabric: '100% Silk Faille & Taffeta · Internal Silk Organza Support',
    fit: 'Structured bodice with voluminous tiered skirt · Custom sizing available',
    craft: 'Over 400 hours of sculptural pleating in our Paris atelier',
    care: 'Specialist couture dry clean only · Complimentary atelier refresh',
    delivery: 'White-glove insured delivery · Includes archival dress cover',
    modelNote: 'Model is 179 cm and wears size S · Available up to XXL & bespoke',
    variants: [
      {
        name: 'Sculpted Ivory',
        backdropWord: 'IVORY',
        swatch: '#ede9e2',
        tint: '#ece7df',
        src: `${IT}ivory_ballgown.webp`,
        gallery: buildClothingViews(`${IT}ivory_ballgown.webp`, `${LK}look6.webp`),
        stock: { XS: 2, S: 3, M: 3, L: 2, XL: 2, XXL: 2 },
      },
      {
        name: 'Look 20 Styling',
        backdropWord: 'LOOK 20',
        swatch: '#e5dfd7',
        tint: '#eae4dc',
        src: `${LK}look6.webp`,
        gallery: buildClothingViews(`${LK}look6.webp`, `${IT}ivory_ballgown.webp`),
        stock: { XS: 2, S: 2, M: 2, L: 2, XL: 2, XXL: 1 },
      },
    ],
    sizes: [
      { label: 'XS', stock: 2 },
      { label: 'S', stock: 3 },
      { label: 'M', stock: 3 },
      { label: 'L', stock: 2 },
      { label: 'XL', stock: 2 },
      { label: 'XXL', stock: 2 },
    ],
  },
];

export function getProductByParam(search: string): GarmentProduct {
  const params = new URLSearchParams(search);
  const idParam = params.get('id');
  const slugParam = params.get('slug');
  if (slugParam) {
    const found = GARMENT_PRODUCTS.find((p) => p.slug === slugParam);
    if (found) return found;
  }
  if (idParam !== null) {
    const idx = Number(idParam);
    if (Number.isInteger(idx) && idx >= 0 && idx < GARMENT_PRODUCTS.length) {
      return GARMENT_PRODUCTS[idx];
    }
  }
  return GARMENT_PRODUCTS[0];
}
