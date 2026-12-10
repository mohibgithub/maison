import * as React from "react"
import CoutureProductHero from "@/components/ui/couture-product-hero"
import {
  GARMENT_PRODUCTS,
  SIZE_GUIDE_ROWS,
  getProductByParam,
  type GarmentProduct,
} from "../data/products"

type CartEntry = {
  key: string
  name: string
  priceStr: string
  priceNum: number
  qty: number
  itemIdx: number | null
  img: string | null
  size?: string
}

const CART_STORAGE_KEY = "lpm_cart_v1"
const SAVED_STORAGE_KEY = "lpm_saved_v1"

function loadCart(): CartEntry[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveCart(entries: CartEntry[]) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries))
  } catch {
    // ignore storage errors
  }
}

function loadSaved(): number[] {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((n) => Number.isInteger(n)) : []
  } catch {
    return []
  }
}

function saveSaved(ids: number[]) {
  try {
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // ignore storage errors
  }
}

export default function ProductDetailPage() {
  const [product, setProduct] = React.useState<GarmentProduct>(() =>
    getProductByParam(typeof window !== "undefined" ? window.location.search : ""),
  )
  const [cart, setCart] = React.useState<CartEntry[]>(loadCart)
  const [savedIds, setSavedIds] = React.useState<number[]>(loadSaved)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const [drawerMode, setDrawerMode] = React.useState<"bag" | "saved">("bag")
  const [modalType, setModalType] = React.useState<null | "search" | "size-guide">(null)
  const [searchTerm, setSearchTerm] = React.useState("")
  const [orderNote, setOrderNote] = React.useState("")

  // Update document title when product changes
  React.useEffect(() => {
    document.title = `${product.name} · Label PJ Mittal`
  }, [product.name])

  // Sync browser back/forward navigation
  React.useEffect(() => {
    const onPop = () => {
      setProduct(getProductByParam(window.location.search))
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  // Keyboard Escape closes overlays
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false)
        setModalType(null)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const totalBagCount = React.useMemo(
    () => cart.reduce((acc, item) => acc + item.qty, 0),
    [cart],
  )
  const totalBagAmount = React.useMemo(
    () => cart.reduce((acc, item) => acc + item.priceNum * item.qty, 0),
    [cart],
  )

  const addToBag = React.useCallback(
    (prod: GarmentProduct, sizeLabel = "S", customPrice?: number) => {
      const priceNum = customPrice ?? prod.price
      const priceStr = `$${priceNum.toLocaleString("en-US")}`
      const key = `item-${prod.id}-${sizeLabel}`
      setCart((prev) => {
        const existing = prev.find((it) => it.key === key)
        const next = existing
          ? prev.map((it) => (it.key === key ? { ...it, qty: it.qty + 1 } : it))
          : [
              ...prev,
              {
                key,
                name: `${prod.name} (${sizeLabel})`,
                priceStr,
                priceNum,
                qty: 1,
                itemIdx: prod.id,
                img: prod.image,
                size: sizeLabel,
              },
            ]
        saveCart(next)
        return next
      })
    },
    [],
  )

  const updateQty = (key: string, delta: number) => {
    setCart((prev) => {
      const next = prev
        .map((it) => (it.key === key ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0)
      saveCart(next)
      return next
    })
  }

  const removeFromCart = (key: string) => {
    setCart((prev) => {
      const next = prev.filter((it) => it.key !== key)
      saveCart(next)
      return next
    })
  }

  const toggleSaved = React.useCallback((id: number, forceState?: boolean) => {
    setSavedIds((prev) => {
      const has = prev.includes(id)
      const shouldAdd = forceState !== undefined ? forceState : !has
      if (shouldAdd === has) return prev
      const next = shouldAdd ? [...prev, id] : prev.filter((x) => x !== id)
      saveSaved(next)
      return next
    })
  }, [])

  const navigateToProduct = (target: GarmentProduct) => {
    const url = `product.html?id=${target.id}`
    window.history.pushState(null, "", url)
    setProduct(target)
    setModalType(null)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Related pieces: prioritize pieces from the same Look, then fill to 4 pieces
  const relatedProducts = React.useMemo(() => {
    const sameLook = GARMENT_PRODUCTS.filter(
      (p) => p.id !== product.id && p.lookNumber === product.lookNumber,
    )
    const others = GARMENT_PRODUCTS.filter(
      (p) => p.id !== product.id && p.lookNumber !== product.lookNumber,
    )
    return [...sameLook, ...others].slice(0, 4)
  }, [product])

  const searchMatches = React.useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    if (!q) return GARMENT_PRODUCTS.slice(0, 6)
    return GARMENT_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q),
    ).slice(0, 6)
  }, [searchTerm])

  const isLiked = savedIds.includes(product.id)

  return (
    <div className="lpm-page-wrap">
      <style>{`
        .lpm-header {
          position: sticky;
          top: 0;
          z-index: 850;
          width: 100%;
          background: #fff;
          padding: 16px clamp(16px, 3vw, 46px) 0;
          border-bottom: 1px solid rgba(230, 235, 240, .85);
        }
        .lpm-header-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          align-items: center;
          min-height: 32px;
        }
        .lpm-brand {
          font-family: var(--display);
          font-weight: 500;
          font-size: 16px;
          letter-spacing: .16em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .lpm-nav {
          display: flex;
          align-items: center;
          gap: clamp(14px, 2vw, 28px);
          font-size: 12.5px;
          font-weight: 500;
          letter-spacing: .06em;
          color: var(--ink);
        }
        .lpm-nav a {
          white-space: nowrap;
          transition: opacity .2s;
        }
        .lpm-nav a:hover { opacity: .6; }
        .lpm-acct {
          justify-self: end;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .lpm-icon-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
        }
        .lpm-icon-btn svg {
          width: 19px;
          height: 19px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.5;
        }
        .lpm-badge {
          position: absolute;
          top: -6px;
          right: -8px;
          min-width: 16px;
          height: 16px;
          padding: 0 4px;
          display: grid;
          place-items: center;
          border-radius: 99px;
          background: var(--ink);
          color: #fff;
          font: 500 9px/1 Inter, system-ui, sans-serif;
          font-variant-numeric: tabular-nums;
        }
        .lpm-offer-strip {
          margin: 13px calc(-1 * clamp(16px, 3vw, 46px)) 0;
          height: 32px;
          overflow: hidden;
          border-top: 1px solid var(--line);
          background: #fff;
          display: flex;
          align-items: center;
        }
        .lpm-offer-marquee {
          display: flex;
          width: max-content;
          animation: lpm-marquee 26s linear infinite;
        }
        .lpm-offer-set {
          display: flex;
          align-items: center;
          font-family: var(--mono-wide);
          font-size: 8.5px;
          letter-spacing: .12em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .lpm-offer-set span {
          display: inline-flex;
          align-items: center;
          padding-right: 26px;
        }
        .lpm-offer-set span::after {
          content: "";
          width: 3px;
          height: 3px;
          margin-left: 26px;
          border-radius: 50%;
          background: var(--ink);
          opacity: .45;
        }
        @keyframes lpm-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .lpm-crumb-bar {
          background: #f3efeb;
          border-bottom: 1px solid rgba(22, 25, 31, .07);
          padding: 12px clamp(16px, 4vw, 56px);
        }
        .lpm-crumb-inner {
          max-width: 1660px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .lpm-crumbs {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--mono-wide);
          font-size: 9px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: var(--mid);
        }
        .lpm-crumbs a:hover { color: var(--ink); }
        .lpm-crumbs strong { font-weight: 400; color: var(--ink); }
        .lpm-back-link {
          font-family: var(--mono-wide);
          font-size: 9px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: var(--ink);
          border-bottom: 1px solid rgba(22, 25, 31, .4);
          padding-bottom: 2px;
        }

        /* Dossier / Garment Details */
        .lpm-dossier-sec {
          padding: clamp(56px, 6.5vw, 96px) clamp(16px, 4vw, 56px);
          background: #fff;
          border-bottom: 1px solid var(--line);
        }
        .lpm-wrap {
          max-width: 1660px;
          margin: 0 auto;
        }
        .lpm-kicker {
          font-family: var(--mono-wide);
          font-size: 10px;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: var(--mid);
        }
        .lpm-sec-title {
          font-family: var(--display);
          font-weight: 500;
          font-size: clamp(28px, 3.6vw, 48px);
          line-height: 1.06;
          letter-spacing: .025em;
          color: var(--ink);
          margin-top: 10px;
        }
        .lpm-dossier-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1px;
          background: var(--line);
          border: 1px solid var(--line);
          margin-top: clamp(28px, 3.5vw, 44px);
        }
        .lpm-dossier-card {
          background: #fff;
          padding: clamp(24px, 3vw, 40px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 18px;
        }
        .lpm-dossier-card.tint { background: var(--rail); }
        .lpm-dossier-num {
          font-family: var(--mono-wide);
          font-size: 9.5px;
          letter-spacing: .16em;
          text-transform: uppercase;
          color: #9a8175;
        }
        .lpm-dossier-card h3 {
          font-family: var(--display);
          font-weight: 500;
          font-size: 22px;
          letter-spacing: .025em;
          margin-top: 8px;
        }
        .lpm-dossier-card p {
          font-size: 14.5px;
          line-height: 1.72;
          color: var(--mid);
          margin-top: 10px;
        }
        .lpm-dossier-foot {
          padding-top: 14px;
          border-top: 1px solid rgba(22, 25, 31, .08);
          font-family: var(--mono-wide);
          font-size: 9px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: var(--ink);
        }

        /* Related Pieces */
        .lpm-related-sec {
          padding: clamp(56px, 6.5vw, 96px) clamp(16px, 4vw, 56px);
          background: linear-gradient(180deg, #f8f4f1 0%, #ffffff 100%);
        }
        .lpm-related-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: clamp(28px, 3.5vw, 40px);
        }
        .lpm-shop-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }
        .lpm-shop-card {
          position: relative;
          overflow: hidden;
          background: #fff;
          padding: 20px 20px 18px;
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(22, 25, 31, .1);
          cursor: pointer;
          transition: transform .4s var(--ease), box-shadow .4s var(--ease), border-color .25s;
        }
        .lpm-shop-card.tint { background: #faf9f6; }
        .lpm-shop-card:hover {
          transform: translate3d(0, -5px, 0);
          border-color: rgba(22, 25, 31, .22);
          box-shadow: 0 18px 36px rgba(22, 25, 31, .09);
        }
        .lpm-card-fav {
          position: absolute;
          left: 26px;
          top: 26px;
          width: 22px;
          height: 22px;
          z-index: 2;
          color: var(--ink);
        }
        .lpm-card-fav svg {
          width: 100%;
          height: 100%;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.4;
          transition: fill .2s, stroke .2s;
        }
        .lpm-card-fav[aria-pressed="true"] svg {
          fill: #d8a7a0;
          stroke: #b98179;
        }
        .lpm-shop-shot {
          position: relative;
          overflow: hidden;
          height: clamp(260px, 26vw, 380px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px;
          background: #f7f5f2;
        }
        .lpm-shop-shot img {
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
          transition: transform .6s var(--ease);
        }
        .lpm-shop-card:hover .lpm-shop-shot img { transform: scale(1.04); }
        .lpm-shop-meta {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: end;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid rgba(22, 25, 31, .11);
        }
        .lpm-shop-meta h3 {
          font-family: var(--display);
          font-weight: 500;
          font-size: 15px;
          letter-spacing: .035em;
          line-height: 1.3;
        }
        .lpm-shop-meta span {
          display: block;
          grid-column: 1;
          margin-top: 4px;
          font-size: 13px;
          color: var(--mid);
          font-variant-numeric: tabular-nums;
        }
        .lpm-shop-add {
          grid-column: 2;
          grid-row: 1 / 3;
          width: 32px;
          height: 32px;
          position: relative;
          transition: transform .25s var(--ease);
        }
        .lpm-shop-add::before, .lpm-shop-add::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 15px;
          height: 1.5px;
          margin: -.75px 0 0 -7.5px;
          background: var(--ink);
        }
        .lpm-shop-add::after { transform: rotate(90deg); }
        .lpm-shop-add:hover { transform: rotate(90deg); }

        /* Footer */
        .lpm-footer {
          background: var(--ink);
          color: #f1f5fa;
          padding: clamp(52px, 6vw, 84px) clamp(16px, 4vw, 56px) 32px;
        }
        .lpm-ft-monument {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 20px;
          flex-wrap: wrap;
          padding-bottom: 24px;
          border-bottom: 1px solid rgba(255, 255, 255, .12);
        }
        .lpm-ft-wordmark {
          font-family: var(--display);
          font-weight: 500;
          font-size: clamp(32px, 5.5vw, 68px);
          line-height: .95;
          letter-spacing: .08em;
          text-transform: uppercase;
        }
        .lpm-ft-links {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
          font-family: var(--mono-wide);
          font-size: 9.5px;
          letter-spacing: .15em;
          text-transform: uppercase;
          color: rgba(241, 245, 250, .82);
        }
        .lpm-ft-links a:hover { color: #fff; }
        .lpm-ft-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          padding-top: 22px;
          font-family: var(--mono-wide);
          font-size: 9px;
          letter-spacing: .15em;
          text-transform: uppercase;
          color: var(--dim);
        }

        /* Drawer & Modals */
        .lpm-backdrop {
          position: fixed;
          inset: 0;
          z-index: 900;
          background: rgba(22, 25, 31, .46);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity .28s var(--ease), visibility .28s;
        }
        .lpm-backdrop.open { opacity: 1; visibility: visible; pointer-events: auto; }
        .lpm-drawer {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          z-index: 910;
          width: min(440px, 100vw);
          background: #fff;
          display: flex;
          flex-direction: column;
          visibility: hidden;
          transform: translate3d(100%, 0, 0);
          transition: transform .36s var(--ease), visibility .36s;
          border-left: 1px solid var(--line);
        }
        .lpm-drawer.open { visibility: visible; transform: translate3d(0, 0, 0); }
        .lpm-drawer-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 26px;
          border-bottom: 1px solid var(--line);
        }
        .lpm-drawer-tabs { display: flex; gap: 22px; }
        .lpm-drawer-tab {
          font-family: var(--display);
          font-weight: 500;
          font-size: 20px;
          letter-spacing: .04em;
          color: var(--dim);
        }
        .lpm-drawer-tab.active { color: var(--ink); }
        .lpm-close-x { width: 34px; height: 34px; position: relative; }
        .lpm-close-x::before, .lpm-close-x::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 18px;
          height: 1.5px;
          margin: -.75px 0 0 -9px;
          background: var(--ink);
        }
        .lpm-close-x::before { transform: rotate(45deg); }
        .lpm-close-x::after { transform: rotate(-45deg); }
        .lpm-drawer-body { flex: 1; overflow-y: auto; padding: 20px 26px; }
        .lpm-bag-row {
          display: grid;
          grid-template-columns: 72px 1fr auto;
          gap: 14px;
          align-items: center;
          padding: 16px 0;
          border-bottom: 1px solid var(--line);
        }
        .lpm-bag-thumb {
          width: 72px;
          height: 82px;
          background: var(--rail);
          padding: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lpm-bag-thumb img { width: 100%; height: 100%; object-fit: contain; }
        .lpm-qty-ctrl {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 8px;
          border: 1px solid var(--line);
          padding: 4px 10px;
          font-size: 13px;
        }
        .lpm-drawer-foot {
          padding: 22px 26px;
          border-top: 1px solid var(--line);
          background: var(--rail);
        }
        .lpm-ink-btn {
          font-family: var(--mono-wide);
          font-size: 9.5px;
          letter-spacing: .15em;
          text-transform: uppercase;
          padding: 13px 22px;
          background: var(--ink);
          color: #fff;
        }
        .lpm-modal {
          position: fixed;
          inset: 0;
          z-index: 920;
          display: grid;
          place-items: center;
          padding: 18px;
        }
        .lpm-modal-card {
          position: relative;
          z-index: 1;
          width: min(620px, 100%);
          background: #fff;
          border: 1px solid var(--line);
          padding: 28px;
          max-height: 86vh;
          overflow-y: auto;
          box-shadow: 0 24px 60px rgba(22, 25, 31, .2);
        }
        .lpm-size-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 16px;
          font-size: 13px;
        }
        .lpm-size-table th, .lpm-size-table td {
          padding: 11px 8px;
          text-align: left;
          border-bottom: 1px solid var(--line);
          font-variant-numeric: tabular-nums;
        }
        .lpm-size-table th {
          font-family: var(--mono-wide);
          font-size: 9px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: var(--mid);
        }

        @media (max-width: 1024px) {
          .lpm-dossier-grid { grid-template-columns: 1fr; }
          .lpm-shop-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 820px) {
          .lpm-header-row { grid-template-columns: 1fr auto; }
          .lpm-nav { display: none; }
          .lpm-shop-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Sticky Header */}
      <header className="lpm-header">
        <div className="lpm-header-row">
          <a className="lpm-brand" href="index.html#runway">
            Label PJ Mittal
          </a>
          <nav className="lpm-nav" aria-label="Primary navigation">
            <a href="index.html#runway">Runway</a>
            <a href="index.html#collections">Wardrobe</a>
            <a href="products.html">All Pieces</a>
            <a href="index.html#shopBySizes">Size Edit</a>
          </nav>
          <div className="lpm-acct">
            <button
              type="button"
              className="lpm-icon-btn"
              aria-label="Search Archive"
              onClick={() => setModalType("search")}
            >
              <svg viewBox="0 0 24 24">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m15.5 15.5 5 5" />
              </svg>
            </button>
            <button
              type="button"
              className="lpm-icon-btn"
              aria-label={`Saved, ${savedIds.length} items`}
              onClick={() => {
                setDrawerMode("saved")
                setDrawerOpen(true)
              }}
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.6 4.6 0 0 1 20.5 9C20.5 15 12 20 12 20Z" />
              </svg>
              {savedIds.length > 0 && <span className="lpm-badge">{savedIds.length}</span>}
            </button>
            <button
              type="button"
              className="lpm-icon-btn"
              aria-label={`Bag, ${totalBagCount} items`}
              onClick={() => {
                setDrawerMode("bag")
                setDrawerOpen(true)
              }}
            >
              <svg viewBox="0 0 24 24">
                <path d="M5 8h14l1 13H4Z" />
                <path d="M9 10V6a3 3 0 0 1 6 0v4" />
              </svg>
              {totalBagCount > 0 && <span className="lpm-badge">{totalBagCount}</span>}
            </button>
          </div>
        </div>
        <div className="lpm-offer-strip" aria-label="Label PJ Mittal services">
          <div className="lpm-offer-marquee">
            {[0, 1, 2, 3].map((k) => (
              <div key={k} className="lpm-offer-set" aria-hidden={k > 0 || undefined}>
                <span>Private styling appointments</span>
                <span>Complimentary delivery &amp; returns</span>
                <span>Atelier made-to-measure tailoring</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Breadcrumb Bar */}
      <div className="lpm-crumb-bar">
        <div className="lpm-crumb-inner">
          <nav className="lpm-crumbs" aria-label="Breadcrumb">
            <a href="index.html#runway">Home</a>
            <span aria-hidden="true">/</span>
            <a href="products.html">Runway Wardrobe</a>
            <span aria-hidden="true">/</span>
            <strong>{product.name}</strong>
          </nav>
          <a className="lpm-back-link" href="products.html">
            &larr; All Runway Pieces
          </a>
        </div>
      </div>

      {/* Product Hero Showcase */}
      <main>
        <CoutureProductHero
          variants={product.variants}
          eyebrow={product.eyebrow}
          title={product.name}
          description={product.description}
          fabricSummary={product.fabric.split("·")[0].trim()}
          fitSummary={product.fit}
          modelNote={product.modelNote}
          sizes={product.sizes}
          price={product.price}
          liked={isLiked}
          onOpenSizeGuide={() => setModalType("size-guide")}
          onLikeChange={(next) => toggleSaved(product.id, next)}
          onAddToCart={({ size, price: chosenPrice }) => addToBag(product, size, chosenPrice)}
        />

        {/* Atelier Garment Dossier */}
        <section className="lpm-dossier-sec" aria-label="Garment Details and Craftsmanship">
          <div className="lpm-wrap">
            <div className="lpm-kicker">Garment Dossier · Look {product.lookNumber}</div>
            <h2 className="lpm-sec-title">Fabric, Fit &amp; Atelier Craft</h2>
            <div className="lpm-dossier-grid">
              <article className="lpm-dossier-card">
                <div>
                  <div className="lpm-dossier-num">01 / Materiality</div>
                  <h3>Fabric &amp; Composition</h3>
                  <p>{product.fabric}</p>
                </div>
                <div className="lpm-dossier-foot">Traceable Natural Fibres</div>
              </article>
              <article className="lpm-dossier-card tint">
                <div>
                  <div className="lpm-dossier-num">02 / Silhouette</div>
                  <h3>Fit &amp; Proportion</h3>
                  <p>
                    {product.fit}. {product.modelNote}. Complimentary atelier hem and waist
                    adjustments are included on every order.
                  </p>
                </div>
                <div className="lpm-dossier-foot">XS – XXL · Bespoke Tailoring</div>
              </article>
              <article className="lpm-dossier-card">
                <div>
                  <div className="lpm-dossier-num">03 / Provenance &amp; Care</div>
                  <h3>Craft &amp; Garment Care</h3>
                  <p>
                    {product.craft}. {product.care}.
                  </p>
                </div>
                <div className="lpm-dossier-foot">{product.delivery}</div>
              </article>
            </div>
          </div>
        </section>

        {/* Related Pieces / Complete the Look */}
        <section className="lpm-related-sec" aria-label="Complete the Look">
          <div className="lpm-wrap">
            <div className="lpm-related-head">
              <div>
                <div className="lpm-kicker">Runway Wardrobe · Paired Pieces</div>
                <h2 className="lpm-sec-title">Complete the Look</h2>
              </div>
              <a className="lpm-back-link" href="products.html">
                Explore Full Collection &rarr;
              </a>
            </div>
            <div className="lpm-shop-grid">
              {relatedProducts.map((item, pos) => {
                const itemSaved = savedIds.includes(item.id)
                return (
                  <article
                    key={item.id}
                    className={`lpm-shop-card${pos % 2 ? " tint" : ""}`}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest("button")) return
                      navigateToProduct(item)
                    }}
                  >
                    <button
                      type="button"
                      className="lpm-card-fav"
                      aria-pressed={itemSaved}
                      aria-label={`Save ${item.name}`}
                      onClick={() => toggleSaved(item.id)}
                    >
                      <svg viewBox="0 0 24 24">
                        <path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.6 4.6 0 0 1 20.5 9C20.5 15 12 20 12 20Z" />
                      </svg>
                    </button>
                    <div className="lpm-shop-shot">
                      <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                    </div>
                    <div className="lpm-shop-meta">
                      <h3>{item.name}</h3>
                      <span>{item.priceFormatted}</span>
                      <button
                        type="button"
                        className="lpm-shop-add"
                        aria-label={`Add ${item.name} to bag`}
                        onClick={() => {
                          addToBag(item, "S")
                          setDrawerMode("bag")
                          setDrawerOpen(true)
                        }}
                      />
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="lpm-footer">
        <div className="lpm-wrap">
          <div className="lpm-ft-monument">
            <div className="lpm-ft-wordmark">Label PJ Mittal</div>
            <div className="lpm-ft-links">
              <a href="index.html#runway">Runway</a>
              <a href="index.html#collections">Wardrobe</a>
              <a href="products.html">All Pieces</a>
              <a href="index.html#shopBySizes">Sizes</a>
            </div>
          </div>
          <div className="lpm-ft-bottom">
            <span>&copy; 2027 Label PJ Mittal</span>
            <span>Paris &middot; Milan &middot; Tokyo</span>
          </div>
        </div>
      </footer>

      {/* Shopping Bag & Saved Drawer */}
      <div
        className={`lpm-backdrop${drawerOpen ? " open" : ""}`}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className={`lpm-drawer${drawerOpen ? " open" : ""}`}
        aria-label="Shopping bag and saved pieces"
      >
        <div className="lpm-drawer-head">
          <div className="lpm-drawer-tabs">
            <button
              type="button"
              className={`lpm-drawer-tab${drawerMode === "bag" ? " active" : ""}`}
              onClick={() => setDrawerMode("bag")}
            >
              Bag ({totalBagCount})
            </button>
            <button
              type="button"
              className={`lpm-drawer-tab${drawerMode === "saved" ? " active" : ""}`}
              onClick={() => setDrawerMode("saved")}
            >
              Saved ({savedIds.length})
            </button>
          </div>
          <button
            type="button"
            className="lpm-close-x"
            aria-label="Close drawer"
            onClick={() => setDrawerOpen(false)}
          />
        </div>

        <div className="lpm-drawer-body">
          {drawerMode === "bag" ? (
            cart.length === 0 ? (
              <p style={{ padding: "48px 0", textAlign: "center", color: "var(--mid)", fontSize: 14 }}>
                Your shopping bag is currently empty.
              </p>
            ) : (
              cart.map((item) => (
                <div key={item.key} className="lpm-bag-row">
                  <div className="lpm-bag-thumb">
                    {item.img && <img src={item.img} alt="" />}
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--mono-wide)", fontSize: 9.5, letterSpacing: ".12em", textTransform: "uppercase" }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--mid)", marginTop: 4 }}>{item.priceStr}</div>
                    <div className="lpm-qty-ctrl">
                      <button type="button" onClick={() => updateQty(item.key, -1)} aria-label="Decrease quantity">
                        &minus;
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => updateQty(item.key, 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    style={{ fontFamily: "var(--mono-wide)", fontSize: 8.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--mid)" }}
                    onClick={() => removeFromCart(item.key)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )
          ) : savedIds.length === 0 ? (
            <p style={{ padding: "48px 0", textAlign: "center", color: "var(--mid)", fontSize: 14 }}>
              No saved pieces yet. Use the heart icon on any garment to curate your archive.
            </p>
          ) : (
            savedIds.map((id) => {
              const item = GARMENT_PRODUCTS.find((p) => p.id === id)
              if (!item) return null
              return (
                <div key={item.id} className="lpm-bag-row">
                  <div className="lpm-bag-thumb">
                    <img src={item.image} alt="" />
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--mono-wide)", fontSize: 9.5, letterSpacing: ".12em", textTransform: "uppercase" }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--mid)", marginTop: 4 }}>
                      {item.priceFormatted} &middot; Look {item.lookNumber}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="lpm-ink-btn"
                    style={{ padding: "8px 14px" }}
                    onClick={() => {
                      addToBag(item, "S")
                      setDrawerMode("bag")
                    }}
                  >
                    Add
                  </button>
                </div>
              )
            })
          )}
        </div>

        {drawerMode === "bag" && (
          <div className="lpm-drawer-foot">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
              <span className="lpm-kicker">Estimated Total</span>
              <span style={{ fontFamily: "var(--display)", fontWeight: 500, fontSize: 22 }}>
                ${totalBagAmount.toLocaleString("en-US")}
              </span>
            </div>
            <button
              type="button"
              className="lpm-ink-btn"
              style={{ width: "100%" }}
              onClick={() => {
                if (cart.length === 0) return
                setOrderNote("Private client reservation prepared. Our salon concierge will confirm availability.")
              }}
            >
              Request Private Order
            </button>
            {orderNote && (
              <p style={{ marginTop: 10, fontSize: 12.5, color: "var(--mid)", lineHeight: 1.5 }}>{orderNote}</p>
            )}
          </div>
        )}
      </aside>

      {/* Search & Size Guide Modals */}
      {modalType && (
        <div className="lpm-modal" role="dialog" aria-modal="true">
          <div className="lpm-backdrop open" onClick={() => setModalType(null)} />
          <div className="lpm-modal-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ fontFamily: "var(--display)", fontWeight: 500, fontSize: 24, letterSpacing: ".03em" }}>
                {modalType === "search" ? "Search Archive" : "Couture Size Guide"}
              </h3>
              <button
                type="button"
                className="lpm-close-x"
                aria-label="Close modal"
                onClick={() => setModalType(null)}
              />
            </div>

            {modalType === "search" ? (
              <div>
                <input
                  type="search"
                  placeholder="Search jackets, silk gowns, trousers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: "100%",
                    border: 0,
                    borderBottom: "1px solid var(--ink)",
                    padding: "12px 2px",
                    fontSize: 15,
                    marginBottom: 16,
                    outline: "none",
                  }}
                  autoFocus
                />
                {searchMatches.length === 0 ? (
                  <p style={{ color: "var(--mid)", fontSize: 14, padding: "12px 0" }}>
                    No matching pieces in Label PJ Mittal.
                  </p>
                ) : (
                  searchMatches.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "12px 4px",
                        borderBottom: "1px solid var(--line)",
                        gap: 12,
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: "var(--mono-wide)", fontSize: 9.5, letterSpacing: ".12em", textTransform: "uppercase" }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: 13, color: "var(--mid)", marginTop: 4 }}>
                          Look {item.lookNumber} &middot; {item.priceFormatted}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="lpm-ink-btn"
                        style={{ padding: "8px 14px" }}
                        onClick={() => navigateToProduct(item)}
                      >
                        View
                      </button>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--mid)" }}>
                  All Label PJ Mittal silhouettes are cut to European atelier proportions. For bespoke
                  measurements or made-to-measure requests, select your closest size and add a salon
                  note at checkout.
                </p>
                <table className="lpm-size-table">
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Bust</th>
                      <th>Waist</th>
                      <th>Hip</th>
                      <th>Length</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr key={row.size}>
                        <td style={{ fontFamily: "var(--mono-wide)", fontSize: 10 }}>{row.size}</td>
                        <td>{row.bust}</td>
                        <td>{row.waist}</td>
                        <td>{row.hip}</td>
                        <td>{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
