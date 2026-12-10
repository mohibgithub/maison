export type CurrencyCode = 'USD';

export type Money = {
  amount: number;
  currencyCode: CurrencyCode;
  formatted: string;
};

export type StockBySize = {
  [size: string]: number;
};

export type ProductMediaView = {
  src: string;
  label: string;
  focus?: [number, number];
  zoom?: number;
};

export type ProductVariant = {
  id: string;
  productId: string;
  name: string;
  backdropWord: string;
  swatch: string;
  tint: string;
  src: string;
  size?: string;
  price: Money;
  availableForSale: boolean;
  quantityAvailable?: number;
  gallery?: ProductMediaView[];
  soldOut?: string[];
  stock?: StockBySize;
};

export type ProductSizeOption = {
  label: string;
  soldOut?: boolean;
  price?: number;
  stock?: number;
};

export type ProductSpecification = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  legacyIndex: number;
  handle: string;
  sku: string;
  title: string;
  price: Money;
  compareAtPrice?: Money;
  rating: number;
  reviewCount: number;
  deliveryBadge: string;
  category: 'clothing' | 'accessories';
  categoryLabel: string;
  collectionHandle: string;
  lookNumber: number;
  lookName: string;
  featuredImage: string;
  lookImage: string;
  eyebrow: string;
  description: string;
  fabric: string;
  fit: string;
  craft: string;
  care: string;
  delivery: string;
  modelNote: string;
  specifications: ProductSpecification[];
  sellerInfo: string;
  variants: ProductVariant[];
  sizes: ProductSizeOption[];
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  lookNumber?: number;
};

export type CartLine = {
  id: string;
  productId: string;
  variantId: string;
  legacyIndex: number | null;
  title: string;
  variantTitle?: string;
  size?: string;
  price: Money;
  quantity: number;
  image: string | null;
  lookNumber?: number;
};

export type Cart = {
  id: string;
  lines: CartLine[];
  totalQuantity: number;
  subtotal: Money;
  checkoutUrl: string | null;
};

export type CheckoutPreparationResult = {
  status: 'prepared' | 'empty';
  message: string;
  checkoutUrl: string | null;
};

export type RunwayLook = {
  lookNumber: number;
  name: string;
  image: string;
  aspectRatio: number;
};
