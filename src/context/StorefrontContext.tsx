import * as React from 'react';
import { storefrontProvider } from '../services/storefront/storefront.provider';
import type {
  Cart,
  CartLine,
  CheckoutPreparationResult,
  Collection,
  Product,
  RunwayLook,
} from '../services/storefront/storefront.types';

const CART_STORAGE_KEY = 'lpm_cart_v1';
const SAVED_STORAGE_KEY = 'lpm_saved_v1';

export type ModalType = null | 'search' | 'login' | 'size-guide';

type StorefrontContextValue = {
  products: Product[];
  collections: Collection[];
  runwayLooks: RunwayLook[];
  cart: Cart;
  savedIds: number[];
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  drawerOpen: boolean;
  drawerMode: 'bag' | 'saved';
  openDrawer: (mode?: 'bag' | 'saved') => void;
  closeDrawer: () => void;
  modalType: ModalType;
  openModal: (type: Exclude<ModalType, null>) => void;
  closeModal: () => void;
  closeAllOverlays: () => void;
  addToCart: (
    product: Product,
    options?: {
      variantId?: string;
      size?: string;
      priceAmount?: number;
      sourceEl?: HTMLElement | null;
      openBag?: boolean;
    },
  ) => void;
  updateCartQuantity: (lineId: string, delta: number) => void;
  removeCartLine: (lineId: string) => void;
  toggleSaved: (legacyIndex: number, forceState?: boolean) => void;
  isSaved: (legacyIndex: number) => boolean;
  prepareCheckout: () => CheckoutPreparationResult;
  bagButtonRef: React.RefObject<HTMLButtonElement | null>;
  savedBadgeRef: React.RefObject<HTMLSpanElement | null>;
  cartBadgeRef: React.RefObject<HTMLSpanElement | null>;
};

const StorefrontContext = React.createContext<StorefrontContextValue | null>(null);

function parseRawPrice(raw: unknown): number {
  if (typeof raw === 'number') return raw;
  return Number(String(raw ?? '').replace(/[^0-9.]/g, '')) || 0;
}

function hydrateCartLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const normalized: CartLine[] = [];
    for (const entry of parsed) {
      if (!entry) continue;
      // Support both new CartLine shape and legacy {key, name, priceNum, priceStr, qty, itemIdx, img}
      if (entry.productId && entry.price?.amount !== undefined) {
        normalized.push(entry as CartLine);
      } else if (entry.key) {
        const idx = typeof entry.itemIdx === 'number' ? entry.itemIdx : null;
        const prod = idx !== null ? storefrontProvider.getProductByIndex(idx) : undefined;
        const amount = parseRawPrice(entry.priceNum ?? entry.priceStr);
        normalized.push({
          id: String(entry.key),
          productId: prod?.id ?? String(entry.key),
          variantId: prod?.variants[0]?.id ?? `${entry.key}-default`,
          legacyIndex: idx,
          title: String(entry.name ?? prod?.title ?? 'Runway Piece'),
          size: entry.size,
          price: {
            amount,
            currencyCode: 'USD',
            formatted: String(entry.priceStr ?? `$${amount.toLocaleString('en-US')}`),
          },
          quantity: Number(entry.qty) || 1,
          image: entry.img ?? prod?.featuredImage ?? null,
          lookNumber: prod?.lookNumber,
        });
      }
    }
    return normalized;
  } catch {
    return [];
  }
}

function hydrateSavedIds(): number[] {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => Number.isInteger(id)) : [];
  } catch {
    return [];
  }
}

export function StorefrontProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<CartLine[]>(hydrateCartLines);
  const [savedIds, setSavedIds] = React.useState<number[]>(hydrateSavedIds);
  const [activeFilter, setActiveFilter] = React.useState<string>('all');
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [drawerMode, setDrawerMode] = React.useState<'bag' | 'saved'>('bag');
  const [modalType, setModalType] = React.useState<ModalType>(null);

  const bagButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const savedBadgeRef = React.useRef<HTMLSpanElement | null>(null);
  const cartBadgeRef = React.useRef<HTMLSpanElement | null>(null);

  const products = React.useMemo(() => storefrontProvider.getProducts('all'), []);
  const collections = React.useMemo(() => storefrontProvider.getCollections(), []);
  const runwayLooks = React.useMemo(() => storefrontProvider.getRunwayLooks(), []);
  const cart = React.useMemo(() => storefrontProvider.buildCart(lines), [lines]);

  React.useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // ignore storage errors
    }
  }, [lines]);

  React.useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const animateBadge = React.useCallback((badge: HTMLSpanElement | null) => {
    if (!badge || !badge.animate) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    badge.animate(
      [{ transform: 'scale(.65)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }],
      { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' },
    );
  }, []);

  const animateFlyToBag = React.useCallback(
    (source: HTMLElement | null | undefined, fallbackSrc: string) => {
      const targetBtn = bagButtonRef.current;
      if (!source || !fallbackSrc || !targetBtn || !targetBtn.animate) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const sourceImg = source.matches('img')
        ? (source as HTMLImageElement)
        : (source
            .closest('.card,.shop-card,.duo-card')
            ?.querySelector('.shot img,.shop-shot img,.duo-media img') as HTMLImageElement | null);
      const start = (sourceImg?.getClientRects().length ? sourceImg : source).getBoundingClientRect();
      const target = targetBtn.getBoundingClientRect();
      if (!start.width || !start.height || !target.width || !target.height) return;

      const image = document.createElement('img');
      const width = start.width;
      const height = start.height;
      const scale = Math.min(1, 28 / Math.max(width, height));
      image.src = sourceImg?.currentSrc || fallbackSrc;
      image.alt = '';
      image.setAttribute('aria-hidden', 'true');
      Object.assign(image.style, {
        position: 'fixed',
        left: `${start.left}px`,
        top: `${start.top}px`,
        width: `${width}px`,
        height: `${height}px`,
        maxWidth: 'none',
        maxHeight: 'none',
        margin: '0',
        objectFit: 'contain',
        pointerEvents: 'none',
        zIndex: '1200',
        transformOrigin: 'center center',
        filter: 'drop-shadow(0 8px 18px rgba(22,25,31,.18))',
      });
      document.body.append(image);
      const endWidth = width * scale;
      const endHeight = height * scale;
      const endX = target.left + target.width / 2 - endWidth / 2;
      const endY = target.top + target.height / 2 - endHeight / 2;
      const animation = image.animate(
        [
          {
            left: `${start.left}px`,
            top: `${start.top}px`,
            width: `${width}px`,
            height: `${height}px`,
            opacity: 1,
          },
          {
            left: `${endX}px`,
            top: `${endY}px`,
            width: `${endWidth}px`,
            height: `${endHeight}px`,
            opacity: 0.25,
          },
        ],
        { duration: 720, easing: 'cubic-bezier(.45,0,.8,.55)', fill: 'forwards' },
      );
      animation.onfinish = () => image.remove();
    },
    [],
  );

  const openDrawer = React.useCallback((mode: 'bag' | 'saved' = 'bag') => {
    setModalType(null);
    setDrawerMode(mode);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = React.useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const openModal = React.useCallback((type: Exclude<ModalType, null>) => {
    setDrawerOpen(false);
    setModalType(type);
  }, []);

  const closeModal = React.useCallback(() => {
    setModalType(null);
  }, []);

  const closeAllOverlays = React.useCallback(() => {
    setDrawerOpen(false);
    setModalType(null);
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (drawerOpen || modalType !== null)) {
        closeAllOverlays();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, modalType, closeAllOverlays]);

  const addToCart = React.useCallback<StorefrontContextValue['addToCart']>(
    (product, options = {}) => {
      setLines((prev) =>
        storefrontProvider.addCartLine(prev, {
          product,
          variantId: options.variantId,
          size: options.size,
          priceAmount: options.priceAmount,
        }),
      );
      animateFlyToBag(options.sourceEl, product.featuredImage);
      requestAnimationFrame(() => animateBadge(cartBadgeRef.current));
      if (options.openBag) {
        openDrawer('bag');
      }
    },
    [animateFlyToBag, animateBadge, openDrawer],
  );

  const updateCartQuantity = React.useCallback((lineId: string, delta: number) => {
    setLines((prev) => {
      const target = prev.find((l) => l.id === lineId);
      if (!target) return prev;
      return storefrontProvider.updateCartLine(prev, lineId, target.quantity + delta);
    });
  }, []);

  const removeCartLine = React.useCallback((lineId: string) => {
    setLines((prev) => storefrontProvider.removeCartLine(prev, lineId));
  }, []);

  const toggleSaved = React.useCallback(
    (legacyIndex: number, forceState?: boolean) => {
      setSavedIds((prev) => {
        const has = prev.includes(legacyIndex);
        const shouldAdd = forceState !== undefined ? forceState : !has;
        if (shouldAdd === has) return prev;
        const next = shouldAdd
          ? [...prev, legacyIndex]
          : prev.filter((id) => id !== legacyIndex);
        if (next.length > 0) {
          requestAnimationFrame(() => animateBadge(savedBadgeRef.current));
        }
        return next;
      });
    },
    [animateBadge],
  );

  const isSaved = React.useCallback(
    (legacyIndex: number) => savedIds.includes(legacyIndex),
    [savedIds],
  );

  const prepareCheckout = React.useCallback(
    () => storefrontProvider.prepareCheckout(cart),
    [cart],
  );

  const value = React.useMemo<StorefrontContextValue>(
    () => ({
      products,
      collections,
      runwayLooks,
      cart,
      savedIds,
      activeFilter,
      setActiveFilter,
      drawerOpen,
      drawerMode,
      openDrawer,
      closeDrawer,
      modalType,
      openModal,
      closeModal,
      closeAllOverlays,
      addToCart,
      updateCartQuantity,
      removeCartLine,
      toggleSaved,
      isSaved,
      prepareCheckout,
      bagButtonRef,
      savedBadgeRef,
      cartBadgeRef,
    }),
    [
      products,
      collections,
      runwayLooks,
      cart,
      savedIds,
      activeFilter,
      drawerOpen,
      drawerMode,
      openDrawer,
      closeDrawer,
      modalType,
      openModal,
      closeModal,
      closeAllOverlays,
      addToCart,
      updateCartQuantity,
      removeCartLine,
      toggleSaved,
      isSaved,
      prepareCheckout,
    ],
  );

  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront() {
  const ctx = React.useContext(StorefrontContext);
  if (!ctx) {
    throw new Error('useStorefront must be used inside <StorefrontProvider>');
  }
  return ctx;
}
