import under799Feature from '@/src/assets/images/under-799-feature.png';
import haldiLooksImg from '@/src/assets/images/best-price-offers/haldi-looks.png';
import mehendiGlamImg from '@/src/assets/images/best-price-offers/mehendi-glam.png';
import weddingStylesImg from '@/src/assets/images/best-price-offers/best-price-offers.png';
import cocktailSareesImg from '@/src/assets/images/best-price-offers/golden-cocktail-sarees.png';
import winterWondersImg from '@/src/assets/images/best-price-offers/winter-wonders.png';

import sizeXS from '@/size_XS.png';
import sizeS from '@/size_S.png';
import sizeM from '@/size_M.png';
import sizeL from '@/size_L.png';
import sizeXL from '@/size_XL.png';
import sizeXXL from '@/size_XXL.png';

import type { Collection, RunwayLook } from '../services/storefront/storefront.types';

export const FIRST_LOOK_NUMBER = 15;

export const RUNWAY_LOOKS: RunwayLook[] = [
  { lookNumber: 15, name: 'Silver Satin & Feather', image: '/hero/looks/look1.webp', aspectRatio: 0.3802 },
  { lookNumber: 16, name: 'Champagne Halter Gown', image: '/hero/looks/look2.webp', aspectRatio: 0.3462 },
  { lookNumber: 17, name: 'Sage Organza Dress', image: '/hero/looks/look3.webp', aspectRatio: 0.3912 },
  { lookNumber: 18, name: 'Blush Billow Ensemble', image: '/hero/looks/look4.webp', aspectRatio: 0.3527 },
  { lookNumber: 19, name: 'Cream Coat & Rose Satin', image: '/hero/looks/look5.webp', aspectRatio: 0.3264 },
  { lookNumber: 20, name: 'Ivory Sculpted Ruffle', image: '/hero/looks/look6.webp', aspectRatio: 0.4473 },
];

export const DEMO_COLLECTIONS: Collection[] = [
  { id: 'col-all', handle: 'all', title: 'All Pieces' },
  { id: 'col-look-0', handle: 'look-0', title: 'Suits', lookNumber: 15 },
  { id: 'col-look-1', handle: 'look-1', title: 'Kurtas', lookNumber: 16 },
  { id: 'col-look-2', handle: 'look-2', title: 'Sarees', lookNumber: 17 },
  { id: 'col-look-3', handle: 'look-3', title: 'Dresses', lookNumber: 18 },
  { id: 'col-look-4', handle: 'look-4', title: 'Loungewear', lookNumber: 19 },
  { id: 'col-look-5', handle: 'look-5', title: 'Plus Sizes', lookNumber: 20 },
];

export const PRICE_LOVE_ITEMS = [
  { label: 'Shop under 699', alt: 'UNDER 699', image: under799Feature },
  { label: 'Shop under 799', alt: 'UNDER 799', image: under799Feature },
  { label: 'Shop under 999', alt: 'UNDER 999', image: under799Feature },
];

export const BEST_PRICE_OFFERS = [
  { className: 'offer-haldi', label: 'Shop Haldi Looks offers', alt: 'Haldi Looks, up to 70% off', image: haldiLooksImg },
  { className: 'offer-mehendi', label: 'Shop Mehendi Glam offers', alt: 'Mehendi Glam, up to 50% off', image: mehendiGlamImg },
  { className: 'offer-wedding', label: 'Shop Wedding Styles offers', alt: 'Wedding Styles, minimum 50% off', image: weddingStylesImg },
  { className: 'offer-cocktail', label: 'Shop Cocktail Sarees offers', alt: 'Cocktail Sarees, starting at 1499 rupees', image: cocktailSareesImg },
  { className: 'offer-winter', label: 'Shop Winter Wonders offers', alt: 'Winter Wonders, up to 60% off', image: winterWondersImg },
];

export const SIZE_CARDS = [
  { label: 'XS', alt: 'Extra small size', image: sizeXS },
  { label: 'S', alt: 'Small size', image: sizeS },
  { label: 'M', alt: 'Medium size', image: sizeM },
  { label: 'L', alt: 'Large size', image: sizeL },
  { label: 'XL', alt: 'Extra large size', image: sizeXL },
  { label: 'XXL', alt: 'Double extra large size', image: sizeXXL },
];

export type MegaMenuCategory = {
  id: string;
  label: string;
  columns: {
    heading: string;
    links: { label: string; href: string }[];
  }[];
  features: {
    title: string;
    image: string;
    href: string;
  }[];
};

export const MEGA_MENU_CATEGORIES: MegaMenuCategory[] = [
  {
    id: 'mega-women',
    label: 'Women',
    columns: [
      {
        heading: 'Festive',
        links: [
          { label: 'Sarees', href: '/#collections' },
          { label: 'Kurtas & Sets', href: '/#collections' },
          { label: 'Kaftans', href: '/#collections' },
          { label: 'Fusion Sets', href: '/#collections' },
          { label: 'Lehengas', href: '/#collections' },
        ],
      },
      {
        heading: 'Pret',
        links: [
          { label: 'Dresses', href: '/#collections' },
          { label: 'Co-ord Sets', href: '/#collections' },
          { label: 'Kaftans', href: '/#collections' },
        ],
      },
      {
        heading: 'Exclusive Styles',
        links: [
          { label: 'New In', href: '/#collections' },
          { label: 'Ready to Ship', href: '/#collections' },
          { label: 'Celebrity Spotlight', href: '/#collections' },
        ],
      },
    ],
    features: [
      { title: 'Festive Dressing', image: '/hero/looks/look2.webp', href: '/#collections' },
      { title: 'The New Edit', image: '/hero/looks/look4.webp', href: '/#collections' },
    ],
  },
  {
    id: 'mega-men',
    label: 'Men',
    columns: [
      {
        heading: 'Festive',
        links: [
          { label: 'Kurtas', href: '/#collections' },
          { label: 'Bandi Sets', href: '/#collections' },
          { label: 'Shirts', href: '/#collections' },
        ],
      },
      {
        heading: 'Groom',
        links: [
          { label: 'Sherwani Sets', href: '/#collections' },
          { label: 'Raja Koti Sets', href: '/#collections' },
        ],
      },
      {
        heading: 'New In',
        links: [
          { label: 'Ready to Ship', href: '/#collections' },
          { label: 'Celebrity Spotlight', href: '/#collections' },
        ],
      },
    ],
    features: [
      { title: 'Festive Looks', image: '/hero/looks/look1.webp', href: '/#collections' },
      { title: 'New Season', image: '/hero/looks/look5.webp', href: '/#collections' },
    ],
  },
  {
    id: 'mega-bridal',
    label: 'Bridal',
    columns: [
      {
        heading: 'Bridal',
        links: [
          { label: 'Lehengas', href: '/#collections' },
          { label: 'Sarees', href: '/#collections' },
          { label: 'Kurta Sets', href: '/#collections' },
          { label: 'Fusion Sets', href: '/#collections' },
          { label: 'Gowns', href: '/#collections' },
        ],
      },
      {
        heading: 'Groom',
        links: [
          { label: 'Sherwani Sets', href: '/#collections' },
          { label: 'Raja Koti Sets', href: '/#collections' },
        ],
      },
      {
        heading: 'In Focus',
        links: [
          { label: 'Celebrity Spotlight', href: '/#collections' },
          { label: 'The Bridal Edit', href: '/#collections' },
        ],
      },
    ],
    features: [
      { title: 'Bridal Couture', image: '/hero/looks/look3.webp', href: '/#collections' },
      { title: 'Wedding Edit', image: '/hero/looks/look6.webp', href: '/#collections' },
    ],
  },
  {
    id: 'mega-jewellery',
    label: 'Jewellery',
    columns: [
      {
        heading: 'Fine Jewellery',
        links: [
          { label: 'Cuffs', href: '/#collections' },
          { label: 'Earrings', href: '/#collections' },
          { label: 'Neckpieces', href: '/#collections' },
          { label: 'Rings', href: '/#collections' },
        ],
      },
    ],
    features: [
      { title: 'The Detail Edit', image: '/hero/items/pearl_clutch.webp', href: '/#collections' },
      { title: 'Evening Accents', image: '/hero/items/gold_belt.webp', href: '/#collections' },
    ],
  },
];
