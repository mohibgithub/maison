import { DEMO_PRODUCTS } from '../../data/demoProducts';
import { DEMO_COLLECTIONS, RUNWAY_LOOKS } from '../../data/demoCollections';
import type {
  Cart,
  CartLine,
  CheckoutPreparationResult,
  Collection,
  Product,
  RunwayLook,
} from './storefront.types';

export type AddCartLineInput = {
  product: Product;
  variantId?: string;
  size?: string;
  priceAmount?: number;
};

export interface StorefrontProvider {
  getProducts(filterHandle?: string): Product[];
  getProductByParam(search: string): Product;
  getProductByIndex(index: number): Product | undefined;
  getCollections(): Collection[];
  getRunwayLooks(): RunwayLook[];
  searchProducts(query: string): Product[];
  buildCart(lines: CartLine[]): Cart;
  addCartLine(lines: CartLine[], input: AddCartLineInput): CartLine[];
  updateCartLine(lines: CartLine[], lineId: string, quantity: number): CartLine[];
  removeCartLine(lines: CartLine[], lineId: string): CartLine[];
  prepareCheckout(cart: Cart): CheckoutPreparationResult;
}

function formatUsd(amount: number) {
  return `$${amount.toLocaleString('en-US')}`;
}

export class DemoStorefrontProvider implements StorefrontProvider {
  getProducts(filterHandle = 'all'): Product[] {
    if (filterHandle === 'all') return DEMO_PRODUCTS;
    if (filterHandle === 'clothing' || filterHandle === 'accessories') {
      return DEMO_PRODUCTS.filter((p) => p.category === filterHandle);
    }
    return DEMO_PRODUCTS.filter((p) => p.collectionHandle === filterHandle);
  }

  getProductByParam(search: string): Product {
    const params = new URLSearchParams(search);
    const idParam = params.get('id');
    const slugParam = params.get('slug');
    if (slugParam) {
      const bySlug = DEMO_PRODUCTS.find((p) => p.handle === slugParam || p.id === slugParam);
      if (bySlug) return bySlug;
    }
    if (idParam !== null) {
      const idx = Number(idParam);
      if (Number.isInteger(idx) && idx >= 0 && idx < DEMO_PRODUCTS.length) {
        return DEMO_PRODUCTS[idx];
      }
      const byId = DEMO_PRODUCTS.find((p) => p.id === idParam);
      if (byId) return byId;
    }
    return DEMO_PRODUCTS[0];
  }

  getProductByIndex(index: number): Product | undefined {
    return DEMO_PRODUCTS[index];
  }

  getCollections(): Collection[] {
    return DEMO_COLLECTIONS;
  }

  getRunwayLooks(): RunwayLook[] {
    return RUNWAY_LOOKS;
  }

  searchProducts(query: string): Product[] {
    const term = query.trim().toLowerCase();
    if (!term) return DEMO_PRODUCTS.slice(0, 6);
    return DEMO_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.categoryLabel.toLowerCase().includes(term) ||
        p.fabric.toLowerCase().includes(term),
    );
  }

  buildCart(lines: CartLine[]): Cart {
    const totalQuantity = lines.reduce((sum, l) => sum + l.quantity, 0);
    const subtotalAmount = lines.reduce((sum, l) => sum + l.price.amount * l.quantity, 0);
    return {
      id: 'demo-cart-local',
      lines,
      totalQuantity,
      subtotal: {
        amount: subtotalAmount,
        currencyCode: 'USD',
        formatted: formatUsd(subtotalAmount),
      },
      checkoutUrl: null,
    };
  }

  addCartLine(lines: CartLine[], input: AddCartLineInput): CartLine[] {
    const { product, variantId, size, priceAmount } = input;
    const chosenVariant =
      product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    const resolvedVariantId = chosenVariant?.id ?? `${product.id}-default`;
    const lineKey = size ? `item-${product.legacyIndex}-${size}` : `item-${product.legacyIndex}`;
    const amount = priceAmount ?? chosenVariant?.price.amount ?? product.price.amount;
    const displayTitle = size ? `${product.title} (${size})` : product.title;

    const existing = lines.find((l) => l.id === lineKey);
    if (existing) {
      return lines.map((l) => (l.id === lineKey ? { ...l, quantity: l.quantity + 1 } : l));
    }

    const newLine: CartLine = {
      id: lineKey,
      productId: product.id,
      variantId: resolvedVariantId,
      legacyIndex: product.legacyIndex,
      title: displayTitle,
      variantTitle: chosenVariant?.name,
      size,
      price: {
        amount,
        currencyCode: 'USD',
        formatted: formatUsd(amount),
      },
      quantity: 1,
      image: product.featuredImage,
      lookNumber: product.lookNumber,
    };
    return [...lines, newLine];
  }

  updateCartLine(lines: CartLine[], lineId: string, quantity: number): CartLine[] {
    if (quantity <= 0) {
      return this.removeCartLine(lines, lineId);
    }
    return lines.map((l) => (l.id === lineId ? { ...l, quantity } : l));
  }

  removeCartLine(lines: CartLine[], lineId: string): CartLine[] {
    return lines.filter((l) => l.id !== lineId);
  }

  prepareCheckout(cart: Cart): CheckoutPreparationResult {
    if (cart.lines.length === 0) {
      return {
        status: 'empty',
        message: '',
        checkoutUrl: null,
      };
    }
    return {
      status: 'prepared',
      message:
        'Private client reservation prepared. Our Paris salon concierge will confirm availability.',
      checkoutUrl: cart.checkoutUrl,
    };
  }
}

export const storefrontProvider: StorefrontProvider = new DemoStorefrontProvider();
