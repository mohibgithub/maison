"use client"

import * as React from "react"
import gsap from "gsap"

export type StockBySize = { [size: string]: number }

export type CoutureView = {
  src: string
  label?: string
  focus?: [number, number]
  zoom?: number
  mirror?: boolean
}

export type CoutureVariant = {
  name: string
  backdropWord?: string
  swatch: string
  tint?: string
  src: string
  gallery?: CoutureView[]
  soldOut?: string[]
  stock?: StockBySize
}

export type CoutureSize = {
  label: string
  soldOut?: boolean
  price?: number
  stock?: number
}

export type CoutureSpecItem = {
  label: string
  value: string
}

export type CoutureProductHeroProps = {
  variants: CoutureVariant[]
  defaultVariant?: number
  sku?: string
  eyebrow?: string
  title?: string
  description?: string
  rating?: number
  reviewCount?: number
  compareAtPrice?: number
  deliveryBadge?: string
  deliveryHoursText?: string
  fabric?: string
  fit?: string
  craft?: string
  care?: string
  delivery?: string
  modelNote?: string
  specifications?: CoutureSpecItem[]
  sellerInfo?: string
  sizes?: CoutureSize[]
  price?: number
  currency?: string
  lowStock?: number
  toast?: string
  likeColor?: string
  liked?: boolean
  onAddToCart?: (info: { variant: CoutureVariant; size: string; price: number }) => void
  onLikeChange?: (liked: boolean) => void
  onOpenSizeGuide?: () => void
  className?: string
  style?: React.CSSProperties
}

const STAR =
  "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"
const HEART =
  "M12 20.3l-1.4-1.3C5.4 14.3 2 11.2 2 7.4 2 4.4 4.4 2 7.4 2c1.7 0 3.4.8 4.6 2.1C13.2 2.8 14.9 2 16.6 2 19.6 2 22 4.4 22 7.4c0 3.8-3.4 6.9-8.6 11.6z"

const GARMENT_FRAMINGS: Omit<CoutureView, "src">[] = [
  { label: "Full Front" },
  { label: "Bodice & Neckline", focus: [0.5, 0.24], zoom: 1.85 },
  { label: "Waist & Drape", focus: [0.5, 0.52], zoom: 1.9 },
  { label: "Hem & Silhouette", focus: [0.5, 0.8], zoom: 1.85 },
]

export function focusPosition(f: number, z: number) {
  if (z <= 1) return 50
  const p = (f * z - 0.5) / (z - 1)
  return Math.round(Math.min(1, Math.max(0, p)) * 1000) / 10
}

export function availability(
  size: { label: string; soldOut?: boolean; stock?: number } | undefined,
  variant: { soldOut?: string[]; stock?: StockBySize } | undefined,
) {
  if (!size) return { soldOut: true, stock: 0 }
  const stock = variant?.stock?.[size.label] ?? size.stock
  const soldOut = !!size.soldOut || !!variant?.soldOut?.includes(size.label) || stock === 0
  return { soldOut, stock: soldOut ? 0 : stock }
}

const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

function viewStyle(v: CoutureView): React.CSSProperties {
  const z = v.zoom ?? 1
  const [fx, fy] = v.focus ?? [0.5, 0.5]
  return {
    backgroundImage: `url("${v.src}")`,
    backgroundSize: z <= 1 ? "contain" : `${z * 100}% auto`,
    backgroundPosition: `${focusPosition(fx, z)}% ${focusPosition(fy, z)}%`,
    transform: v.mirror ? "scaleX(-1)" : undefined,
  }
}

function TruckIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 4h13v11H1z" />
      <path d="M14 8h4l3 3v4h-7z" />
      <circle cx="5.5" cy="17.5" r="2" />
      <circle cx="17.5" cy="17.5" r="2" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-6.5-5.6-6.5-11.2a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="9.8" r="2.2" />
    </svg>
  )
}

function RulerIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 15.5 15.5 3 21 8.5 8.5 21 3 15.5Z" />
      <path d="M12.5 6 14.5 8M9.5 9 11.5 11M6.5 12 8.5 14" />
    </svg>
  )
}

function Stars({ value }: { value: number }) {
  const row = (fill: boolean) =>
    [0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 20 20" aria-hidden="true">
        <path
          d={STAR}
          fill={fill ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    ))
  return (
    <span className="lpm-stars" role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      <span className="lpm-starrow">{row(false)}</span>
      <span
        className="lpm-starrow lpm-starfill"
        style={{ clipPath: `inset(0 ${100 - value * 20}% 0 0)` }}
      >
        {row(true)}
      </span>
    </span>
  )
}

export default function CoutureProductHero({
  variants,
  defaultVariant = 0,
  sku = "LPM-1501",
  eyebrow = "Runway Wardrobe",
  title = "Feather Jacket",
  description = "",
  rating = 4.9,
  reviewCount = 18,
  compareAtPrice,
  deliveryBadge = "48 hrs",
  deliveryHoursText = "48 hours delivery",
  fabric = "100% Mulberry Silk",
  fit = "Tailored relaxed drape · True to size",
  craft = "Hand-finished in our Paris & Milan ateliers",
  care = "Specialist couture dry clean only",
  delivery = "Complimentary insured courier · 2–4 business days",
  modelNote = "",
  specifications = [],
  sellerInfo = "Label PJ Mittal Couture Atelier — 24 Rue Saint-Honoré, Paris.",
  sizes = [
    { label: "XS", stock: 4 },
    { label: "S", stock: 5 },
    { label: "M", stock: 3 },
    { label: "L", stock: 3 },
    { label: "XL", stock: 2 },
    { label: "XXL", stock: 1 },
  ],
  price = 2900,
  currency = "$",
  lowStock = 3,
  toast = "Added to Shopping Bag",
  likeColor = "#b98179",
  liked: controlledLiked,
  onAddToCart,
  onLikeChange,
  onOpenSizeGuide,
  className,
  style,
}: CoutureProductHeroProps) {
  const count = variants.length
  const [active, setActive] = React.useState(() =>
    Math.min(Math.max(defaultVariant, 0), Math.max(count - 1, 0)),
  )
  const avail = (vi: number, label: string) =>
    availability(
      sizes.find((s) => s.label === label),
      variants[vi],
    )
  const firstFree = (vi: number) =>
    sizes.find((s) => !avail(vi, s.label).soldOut)?.label ?? sizes[0]?.label ?? ""

  const [size, setSize] = React.useState(() =>
    firstFree(Math.min(Math.max(defaultVariant, 0), Math.max(count - 1, 0))),
  )
  const [cart, setCart] = React.useState<"idle" | "busy" | "done">("idle")
  const cartTimers = React.useRef<number[]>([])
  const [vZoom, setVZoom] = React.useState(false)
  const [hintSeen, setHintSeen] = React.useState(false)
  const [internalLiked, setInternalLiked] = React.useState(false)
  const liked = controlledLiked !== undefined ? controlledLiked : internalLiked
  const [likeMsg, setLikeMsg] = React.useState("")
  const [toastNote, setToastNote] = React.useState("")
  const [viewer, setViewer] = React.useState<number | null>(null)
  const [thumbSet, setThumbSet] = React.useState(active)

  // Pincode & delivery carousel & accordions state
  const [pincode, setPincode] = React.useState("110001")
  const [editingPin, setEditingPin] = React.useState(false)
  const [pinDraft, setPinDraft] = React.useState("110001")
  const [promoSlide, setPromoSlide] = React.useState(0)
  const [openSection, setOpenSection] = React.useState<string | null>("info")

  const currentSizeObj = sizes.find((s) => s.label === size)
  const currentPrice = currentSizeObj?.price ?? price
  const resolvedCompareAt =
    compareAtPrice && compareAtPrice > currentPrice ? compareAtPrice : undefined
  const discountPct = resolvedCompareAt
    ? Math.round(((resolvedCompareAt - currentPrice) / resolvedCompareAt) * 100)
    : 0

  const pieceRefs = React.useRef<(HTMLImageElement | null)[]>([])
  const wordRefs = React.useRef<(HTMLSpanElement | null)[]>([])
  const tiltRef = React.useRef<HTMLDivElement | null>(null)
  const sheenRef = React.useRef<HTMLSpanElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const loupeRef = React.useRef<HTMLSpanElement | null>(null)
  const loupeImgRef = React.useRef<HTMLSpanElement | null>(null)
  const holding = React.useRef(false)
  const lastPointer = React.useRef("mouse")
  const floatRef = React.useRef<HTMLDivElement | null>(null)
  const floorRef = React.useRef<HTMLSpanElement | null>(null)
  const rootRef = React.useRef<HTMLElement | null>(null)
  const thumbsRef = React.useRef<HTMLSpanElement | null>(null)
  const priceRef = React.useRef<HTMLSpanElement | null>(null)
  const likeRef = React.useRef<HTMLButtonElement | null>(null)
  const burstRef = React.useRef<HTMLSpanElement | null>(null)
  const pillRef = React.useRef<HTMLSpanElement | null>(null)
  const toastRef = React.useRef<HTMLDivElement | null>(null)
  const toastTimer = React.useRef<gsap.core.Tween | null>(null)
  const boxRef = React.useRef<HTMLDivElement | null>(null)
  const closeRef = React.useRef<HTMLButtonElement | null>(null)
  const opener = React.useRef<HTMLElement | null>(null)
  const shown = React.useRef(active)
  const firstPrice = React.useRef(currentPrice)

  // Reset state cleanly when switching product
  React.useEffect(() => {
    const startIdx = Math.min(Math.max(defaultVariant, 0), Math.max(count - 1, 0))
    setActive(startIdx)
    setThumbSet(startIdx)
    shown.current = startIdx
    setSize(firstFree(startIdx))
    setViewer(null)
    setVZoom(false)
    setCart("idle")
    setOpenSection("info")
    firstPrice.current = price
    pieceRefs.current.forEach(
      (el, i) =>
        el &&
        gsap.set(el, {
          yPercent: 0,
          rotation: 0,
          autoAlpha: i === startIdx ? 1 : 0,
        }),
    )
    wordRefs.current.forEach(
      (el, i) => el && gsap.set(el, { yPercent: 0, autoAlpha: i === startIdx ? 1 : 0 }),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, count, defaultVariant, price])

  React.useLayoutEffect(() => {
    pieceRefs.current.forEach(
      (el, i) =>
        el &&
        gsap.set(el, {
          yPercent: 0,
          rotation: 0,
          autoAlpha: i === shown.current ? 1 : 0,
        }),
    )
    wordRefs.current.forEach(
      (el, i) => el && gsap.set(el, { yPercent: 0, autoAlpha: i === shown.current ? 1 : 0 }),
    )
  }, [count])

  // Subtle couture float while section is on screen
  React.useEffect(() => {
    const wrap = floatRef.current
    const floor = floorRef.current
    const root = rootRef.current
    if (!wrap || !floor || !root || prefersReduced()) return
    const tl = gsap.timeline({
      repeat: -1,
      yoyo: true,
      defaults: { duration: 2.8, ease: "sine.inOut" },
    })
    tl.to(wrap, { y: "-0.75cqw" }, 0).to(floor, { scaleX: 0.9, opacity: 0.65 }, 0)
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.resume() : tl.pause()))
    io.observe(root)
    return () => {
      io.disconnect()
      tl.kill()
    }
  }, [])

  React.useEffect(
    () => () => {
      toastTimer.current?.kill()
      cartTimers.current.forEach(clearTimeout)
    },
    [],
  )

  // Gentle 3D tilt towards fine pointer + soft light follow
  React.useEffect(() => {
    const root = rootRef.current
    const tilt = tiltRef.current
    const floor = floorRef.current
    if (
      !root ||
      !tilt ||
      !floor ||
      prefersReduced() ||
      !window.matchMedia("(pointer: fine)").matches
    )
      return
    gsap.set(tilt, { transformPerspective: 1200 })
    const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.85, ease: "power3.out" })
    const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.85, ease: "power3.out" })
    const fx = gsap.quickTo(floor, "x", { duration: 0.95, ease: "power3.out" })
    const glow = { x: 0, y: 0 }
    const drift = (x: number, y: number) =>
      gsap.to(glow, {
        x,
        y,
        duration: 1,
        ease: "power3.out",
        overwrite: true,
        onUpdate: () => {
          root.style.setProperty("--mx", glow.x.toFixed(2) + "%")
          root.style.setProperty("--my", glow.y.toFixed(2) + "%")
        },
      })
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return
      const r = (stageRef.current ?? root).getBoundingClientRect()
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
      const k = holding.current ? 0 : 1
      ry(nx * 8 * k)
      rx(-ny * 4.5 * k)
      fx(-nx * 10 * k)
      drift(nx * 7, ny * 5)
    }
    const onLeave = () => {
      ry(0)
      rx(0)
      fx(0)
      drift(0, 0)
    }
    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerleave", onLeave)
    return () => {
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      gsap.killTweensOf(glow)
    }
  }, [])

  const sweep = (delay: number) => {
    const sh = sheenRef.current
    if (!sh || prefersReduced()) return
    gsap.fromTo(
      sh,
      { backgroundPosition: "130% 0%" },
      { backgroundPosition: "-30% 0%", duration: 1.25, ease: "power2.inOut", delay },
    )
  }
  React.useEffect(() => sweep(0.55), [title])

  // Roll price smoothly if per-size pricing differs
  const shownPrice = React.useRef(currentPrice)
  React.useEffect(() => {
    const from = shownPrice.current
    shownPrice.current = currentPrice
    const p = priceRef.current
    if (!p) return
    const fmt = (n: number) => currency + Math.round(n).toLocaleString("en-US")
    if (prefersReduced()) {
      p.textContent = fmt(currentPrice)
      return
    }
    const o = { price: from }
    const tw = gsap.to(o, {
      price: currentPrice,
      duration: 0.55,
      ease: "power2.out",
      onUpdate: () => {
        p.textContent = fmt(o.price)
      },
    })
    if (from !== currentPrice) {
      gsap.fromTo(
        p,
        { y: currentPrice > from ? 7 : -7, opacity: 0.45 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
      )
    }
    return () => {
      tw.kill()
    }
  }, [currentPrice, currency])

  // Auto-cycle express delivery card gently
  React.useEffect(() => {
    if (prefersReduced()) return
    const id = window.setInterval(() => {
      setPromoSlide((s) => (s + 1) % 3)
    }, 4500)
    return () => window.clearInterval(id)
  }, [])

  const pick = (next: number) => {
    const prev = shown.current
    if (next === prev) return
    setActive(next)
    shown.current = next
    if (avail(next, size).soldOut) setSize(firstFree(next))
    const reduce = prefersReduced()
    const pieces = pieceRefs.current
    const words = wordRefs.current
    ;[pieces, words].forEach((list) =>
      list.forEach((el, i) => {
        if (!el) return
        gsap.killTweensOf(el)
        if (i !== prev && i !== next) gsap.set(el, { autoAlpha: 0, yPercent: 0, rotation: 0 })
      }),
    )
    if (reduce) {
      ;[pieces, words].forEach((list) => {
        if (list[prev]) gsap.set(list[prev], { autoAlpha: 0, yPercent: 0, rotation: 0 })
        if (list[next]) gsap.set(list[next], { autoAlpha: 1, yPercent: 0, rotation: 0 })
      })
      setThumbSet(next)
      return
    }
    if (pieces[prev])
      gsap.to(pieces[prev], {
        yPercent: -24,
        rotation: -3,
        autoAlpha: 0,
        duration: 0.38,
        ease: "power2.in",
      })
    if (pieces[next])
      gsap.fromTo(
        pieces[next],
        { yPercent: 26, rotation: 3, autoAlpha: 0 },
        { yPercent: 0, rotation: 0, autoAlpha: 1, duration: 0.62, ease: "power3.out", delay: 0.08 },
      )
    sweep(0.45)
    if (words[prev])
      gsap.to(words[prev], { yPercent: -55, autoAlpha: 0, duration: 0.45, ease: "power2.in" })
    if (words[next])
      gsap.fromTo(
        words[next],
        { yPercent: 55, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.78, ease: "power3.out", delay: 0.08 },
      )
    const thumbs = thumbsRef.current
    if (thumbs) {
      gsap.to(thumbs, {
        autoAlpha: 0,
        x: -8,
        duration: 0.16,
        ease: "power1.in",
        onComplete: () => {
          setThumbSet(next)
          gsap.fromTo(
            thumbs,
            { autoAlpha: 0, x: 8 },
            { autoAlpha: 1, x: 0, duration: 0.3, ease: "power2.out" },
          )
        },
      })
    } else {
      setThumbSet(next)
    }
  }

  const like = () => {
    const next = !liked
    if (controlledLiked === undefined) setInternalLiked(next)
    setLikeMsg(next ? "Saved to archive" : "Removed from saved")
    onLikeChange?.(next)
    const from = likeRef.current
    const pill = pillRef.current
    if (!from || !pill) return
    gsap.killTweensOf(pill)
    if (prefersReduced()) {
      gsap.set(pill, { autoAlpha: 1, y: 0 })
      gsap.to(pill, { autoAlpha: 0, duration: 0, delay: 1.6 })
      return
    }
    gsap
      .timeline()
      .fromTo(
        pill,
        { autoAlpha: 0, y: 6, scale: 0.92 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.32, ease: "back.out(2)" },
      )
      .to(pill, { autoAlpha: 0, y: -10, duration: 0.38, ease: "power2.in" }, "+=1.1")
    if (from.firstElementChild) {
      gsap.fromTo(
        from.firstElementChild,
        { scale: next ? 0.55 : 1.15 },
        { scale: 1, duration: 0.5, ease: "back.out(2.6)" },
      )
    }
    const burst = burstRef.current
    if (!next || !burst) return
    Array.from(burst.children).forEach((h, i) => {
      const a = (-90 + (i - 3) * 26 + gsap.utils.random(-8, 8)) * (Math.PI / 180)
      const d = gsap.utils.random(24, 42)
      gsap.fromTo(
        h,
        { x: 0, y: 0, scale: 0.4, autoAlpha: 1, rotation: 0 },
        {
          x: Math.cos(a) * d,
          y: Math.sin(a) * d,
          scale: gsap.utils.random(0.6, 1),
          rotation: gsap.utils.random(-28, 28),
          autoAlpha: 0,
          duration: gsap.utils.random(0.55, 0.85),
          ease: "power2.out",
        },
      )
    })
  }

  const addToCart = () => {
    if (cart !== "idle" || avail(shown.current, size).soldOut) return
    const reduce = prefersReduced()
    const later = (ms: number, fn: () => void) => cartTimers.current.push(window.setTimeout(fn, ms))
    setCart(reduce ? "done" : "busy")
    later(reduce ? 0 : 600, () => {
      setCart("done")
      showToast()
    })
    later(reduce ? 1500 : 2000, () => setCart("idle"))
  }

  const showToast = () => {
    const variant = variants[shown.current]
    if (variant) onAddToCart?.({ variant, size, price: currentPrice })
    setToastNote(variant ? `${variant.name} · Size ${size}` : `Size ${size}`)
    const t = toastRef.current
    if (!t) return
    toastTimer.current?.kill()
    gsap.killTweensOf(t)
    if (prefersReduced()) {
      gsap.set(t, { autoAlpha: 1, y: 0 })
      toastTimer.current = gsap.delayedCall(3, () => gsap.set(t, { autoAlpha: 0 }))
      return
    }
    gsap.fromTo(t, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.42, ease: "power3.out" })
    toastTimer.current = gsap.delayedCall(3, () =>
      gsap.to(t, { autoAlpha: 0, y: 8, duration: 0.32, ease: "power2.in" }),
    )
  }

  const placeLoupe = (e: React.PointerEvent) => {
    const stage = stageRef.current
    const img = pieceRefs.current[shown.current]
    const lp = loupeRef.current
    const li = loupeImgRef.current
    if (!stage || !img || !lp || !li) return
    const st = stage.getBoundingClientRect()
    const r = img.getBoundingClientRect()
    const L = lp.offsetWidth
    const Z = 2.2
    gsap.set(lp, { x: e.clientX - st.left - L / 2, y: e.clientY - st.top - L / 2 })
    li.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`
    li.style.backgroundPosition = `${-((e.clientX - r.left) * Z - L / 2)}px ${-((e.clientY - r.top) * Z - L / 2)}px`
  }

  const onStageDown = (e: React.PointerEvent) => {
    lastPointer.current = e.pointerType
    if (e.pointerType === "touch" || e.button !== 0) return
    const lp = loupeRef.current
    const li = loupeImgRef.current
    const cur = variants[shown.current]
    if (!lp || !li || !cur) return
    holding.current = true
    setHintSeen(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    li.style.backgroundImage = `url("${cur.src}")`
    if (tiltRef.current) gsap.to(tiltRef.current, { rotationX: 0, rotationY: 0, duration: 0.3 })
    placeLoupe(e)
    gsap.fromTo(
      lp,
      { autoAlpha: 0, scale: 0.65 },
      { autoAlpha: 1, scale: 1, duration: prefersReduced() ? 0 : 0.28, ease: "back.out(2)" },
    )
  }
  const onStageMove = (e: React.PointerEvent) => {
    if (holding.current) placeLoupe(e)
  }
  const onStageUp = () => {
    if (!holding.current) return
    holding.current = false
    if (loupeRef.current)
      gsap.to(loupeRef.current, { autoAlpha: 0, scale: 0.72, duration: prefersReduced() ? 0 : 0.2 })
  }

  const v = variants[thumbSet] ?? variants[0]
  const views: CoutureView[] = v
    ? v.gallery?.length
      ? v.gallery
      : GARMENT_FRAMINGS.map((f) => ({ ...f, src: v.src }))
    : []
  const more = Math.max(0, views.length - 3)

  const openViewer = (i: number) => {
    opener.current = document.activeElement as HTMLElement | null
    setViewer(i)
  }
  const closeViewer = React.useCallback(() => {
    setViewer(null)
    setVZoom(false)
    opener.current?.focus()
  }, [])
  const step = React.useCallback(
    (d: number) => {
      setVZoom(false)
      setViewer((i) => (i === null ? i : (i + d + views.length) % views.length))
    },
    [views.length],
  )
  React.useEffect(() => {
    if (viewer === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer()
      else if (e.key === "ArrowRight") step(1)
      else if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [viewer === null, closeViewer, step])

  const isOpen = viewer !== null
  React.useLayoutEffect(() => {
    if (!isOpen) return
    closeRef.current?.focus()
    if (!prefersReduced() && boxRef.current) {
      gsap.fromTo(
        boxRef.current,
        { autoAlpha: 0, scale: 0.95, y: 14 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.42, ease: "power3.out" },
      )
    }
  }, [isOpen])

  const frameRef = React.useRef<HTMLDivElement | null>(null)
  React.useLayoutEffect(() => {
    if (viewer === null || prefersReduced() || !frameRef.current) return
    gsap.fromTo(
      frameRef.current,
      { autoAlpha: 0.25, scale: 0.985 },
      { autoAlpha: 1, scale: 1, duration: 0.32, ease: "power2.out" },
    )
  }, [viewer])

  const tintOf = (vv: CoutureVariant) => vv.tint ?? vv.swatch
  const here = avail(active, size)
  const stockTone = here.soldOut ? "out" : here.stock !== undefined && here.stock <= lowStock ? "low" : "ok"
  const stockText =
    stockTone === "out"
      ? `Sold out in size ${size}`
      : stockTone === "low"
        ? `Only ${here.stock} left in size ${size}`
        : `In stock · Ready to dispatch`

  const promoSlides = [
    { title: "Express Delivery", pill: "Complimentary on orders above $500" },
    { title: "Atelier Tailoring", pill: "Free hem & waist fit adjustments" },
    { title: "Insured Couture Box", pill: "Paris · Milan · Tokyo dispatch" },
  ]

  const toggleAccordion = (key: string) => {
    setOpenSection((cur) => (cur === key ? null : key))
  }

  return (
    <section
      ref={rootRef}
      className={"lpm-pdp-root" + (className ? " " + className : "")}
      style={{
        ["--lpm-like" as string]: likeColor,
        ["--lpm-tint" as string]: v ? tintOf(variants[active] ?? v) : "#f3efeb",
        ...style,
      }}
      aria-label={title}
    >
      <style>{`
.lpm-pdp-root{
  position:relative;display:flex;flex-direction:column;width:100%;container-type:inline-size;
  overflow:hidden;isolation:isolate;color:var(--ink,#16191f);
  background:#ffffff;
  font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;
  border-bottom:1px solid var(--line,#e6ebf0);
}
:where(.lpm-pdp-root) :where(*,*::before,*::after){box-sizing:border-box}
:where(.lpm-pdp-root) :where(button){font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer}
.lpm-pdp-root img{max-width:none;display:block}
.lpm-bg{
  position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .8s var(--ease,cubic-bezier(.16,1,.3,1));pointer-events:none;
  background:
    radial-gradient(44% 62% at calc(28% + var(--mx,0%)) calc(44% + var(--my,0%)),color-mix(in oklab,var(--t) 34%,#ffffff 20%),transparent 74%),
    linear-gradient(180deg,color-mix(in oklab,var(--t) 16%,#f8f4f1) 0%,#ffffff 100%);
}
.lpm-bg[data-on="true"]{opacity:1}

.lpm-body{
  position:relative;display:grid;
  grid-template-columns:minmax(0,1.05fr) minmax(380px,540px);
  column-gap:clamp(28px,4.5vw,72px);align-items:start;
  max-width:1660px;width:100%;margin:0 auto;
  padding:clamp(24px,3.2vw,48px) clamp(16px,4vw,56px) clamp(48px,5vw,76px);
}

/* Left Showcase Column */
.lpm-showcase{
  position:sticky;top:calc(var(--header-height,96px) + 20px);
  display:flex;flex-direction:column;gap:20px;
}
.lpm-stage-shell{
  position:relative;
  background:linear-gradient(180deg,rgba(243,239,235,.55) 0%,rgba(255,255,255,.8) 100%);
  border:1px solid rgba(22,25,31,.08);
  padding:clamp(18px,2.4vw,32px);
}
.lpm-stage-top{
  display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;
}
.lpm-eyebrow{
  margin:0;font-family:var(--mono-wide,Michroma,sans-serif);
  font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--mid,#737b86)
}
.lpm-stage-edition{
  font-family:var(--mono-wide,Michroma,sans-serif);font-size:9px;letter-spacing:.13em;
  text-transform:uppercase;color:var(--ink,#16191f)
}
.lpm-stage{
  position:relative;width:100%;
  height:clamp(360px,46vw,590px);min-height:340px;
}
.lpm-word{
  position:absolute;left:50%;top:50%;translate:-50% -54%;
  font-family:var(--display,'Clash Display',sans-serif);
  font-size:clamp(48px,7.5vw,122px);line-height:.95;font-weight:500;
  letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;
  color:color-mix(in oklab,var(--t) 55%,rgba(22,25,31,.08));
  opacity:.55;pointer-events:none;user-select:none
}
.lpm-float{position:absolute;inset:0}
.lpm-tilt{position:absolute;inset:0;transform-style:preserve-3d}
.lpm-piece{
  position:absolute;left:50%;top:50%;height:90%;width:90%;
  object-fit:contain;translate:-50% -52%;
  filter:drop-shadow(0 18px 26px rgba(22,25,31,.12));
  user-select:none;-webkit-user-drag:none
}
.lpm-sheen{
  display:block;pointer-events:none;filter:none;
  background:linear-gradient(102deg,transparent 40%,rgba(255,255,255,.45) 50%,transparent 60%) 130% 0/300% 100% no-repeat;
  -webkit-mask-size:contain;mask-size:contain;-webkit-mask-position:center;mask-position:center;
  -webkit-mask-repeat:no-repeat;mask-repeat:no-repeat
}
.lpm-floor{
  position:absolute;left:26%;right:26%;bottom:3%;height:24px;border-radius:50%;
  background:radial-gradient(closest-side,rgba(22,25,31,.16),transparent);filter:blur(5px);pointer-events:none
}
.lpm-loupe{
  position:absolute;left:0;top:0;z-index:3;width:max(132px,14cqw);aspect-ratio:1;border-radius:50%;overflow:hidden;
  visibility:hidden;opacity:0;pointer-events:none;
  background:color-mix(in oklab,var(--lpm-tint) 24%,#ffffff);
  box-shadow:0 0 0 1.5px var(--ink,#16191f),0 18px 44px -12px rgba(22,25,31,.32)
}
.lpm-loupe>span{position:absolute;inset:0;background-repeat:no-repeat}
.lpm-hint{
  position:absolute;left:50%;bottom:0;translate:-50% 0;
  transition:opacity .45s;font-family:var(--mono-wide,Michroma,sans-serif);
  font-size:9px;letter-spacing:.15em;text-transform:uppercase;
  color:var(--mid,#737b86);pointer-events:none;white-space:nowrap
}
.lpm-hint-touch{display:none}
.lpm-hint[data-seen="true"]{opacity:0}
@media (pointer:fine){.lpm-stage{cursor:zoom-in}}
@media (pointer:coarse){.lpm-hint-fine{display:none}.lpm-hint-touch{display:inline}}

.lpm-stage-foot{
  display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;
  padding-top:16px;margin-top:10px;border-top:1px solid rgba(22,25,31,.08);
}
.lpm-thumbs{display:flex;align-items:center;gap:10px}
.lpm-thumbset{display:flex;align-items:center;gap:10px}
.lpm-thumb{
  flex:none;width:54px;height:68px;overflow:hidden;background:#fff;
  border:1px solid rgba(22,25,31,.12);padding:4px;outline-offset:3px;
  transition:transform .25s var(--ease,ease),border-color .25s
}
.lpm-thumb:hover{transform:translateY(-2px);border-color:var(--ink,#16191f)}
.lpm-view{display:block;width:100%;height:100%;background-repeat:no-repeat;background-position:center;background-size:contain}
.lpm-more{
  flex:none;width:44px;height:68px;display:grid;place-items:center;
  background:#fff;color:var(--ink,#16191f);border:1px solid rgba(22,25,31,.14);
  font-family:var(--mono-wide,Michroma,sans-serif);font-size:10px;letter-spacing:.1em;
  transition:background-color .2s,color .2s,border-color .2s
}
.lpm-more:hover{background:var(--ink,#16191f);color:#fff;border-color:var(--ink,#16191f)}

.lpm-swatches-wrap{display:flex;align-items:center;gap:12px}
.lpm-swatches-lbl{
  font-family:var(--mono-wide,Michroma,sans-serif);font-size:8.5px;
  letter-spacing:.14em;text-transform:uppercase;color:var(--mid,#737b86)
}
.lpm-swatches{display:flex;align-items:center;gap:10px}
.lpm-swatch{
  width:24px;height:24px;border-radius:50%;background:var(--sw);
  box-shadow:inset 0 0 0 1px rgba(22,25,31,.24);
  transition:box-shadow .28s,transform .2s
}
.lpm-swatch:hover{transform:scale(1.08)}
.lpm-swatch[aria-pressed="true"]{
  box-shadow:inset 0 0 0 2px var(--sw),inset 0 0 0 4px #fff,0 0 0 1.5px var(--ink,#16191f)
}

/* Right Detail Column (Screenshot Layout in Label PJ Mittal Theme) */
.lpm-buy{
  position:relative;z-index:1;
  background:#fff;
  padding:4px 0;
}
.lpm-title{
  margin:0;font-family:var(--display,'Clash Display',sans-serif);
  font-size:clamp(26px,2.4vw,36px);line-height:1.12;font-weight:500;
  letter-spacing:.02em;color:var(--ink,#16191f);text-wrap:balance
}
.lpm-rating-row{
  display:flex;align-items:center;gap:8px;margin-top:10px;
}
.lpm-stars{position:relative;display:inline-block;color:rgba(22,25,31,.24)}
.lpm-starrow{display:flex;gap:3px}
.lpm-starfill{position:absolute;inset:0;color:#b98179;transition:clip-path .6s cubic-bezier(.2,.8,.2,1)}
.lpm-stars svg{width:15px;height:15px}
.lpm-rating-val{font-size:13px;font-weight:500;color:var(--ink,#16191f);font-variant-numeric:tabular-nums}
.lpm-rating-cnt{font-size:13px;color:var(--mid,#737b86);font-variant-numeric:tabular-nums}
.lpm-sku{
  margin-top:6px;font-size:12.5px;color:var(--mid,#737b86);
  letter-spacing:.03em;font-variant-numeric:tabular-nums
}

.lpm-price-band{
  margin-top:16px;padding:16px 0;
  border-top:1px solid var(--line,#e6ebf0);
  border-bottom:1px solid var(--line,#e6ebf0);
  display:flex;align-items:baseline;flex-wrap:wrap;gap:10px 12px;
}
.lpm-compare-price{
  font-size:16px;color:var(--dim,#a4adb8);text-decoration:line-through;
  font-variant-numeric:tabular-nums
}
.lpm-price{
  font-family:var(--display,'Clash Display',sans-serif);
  font-weight:500;font-size:24px;letter-spacing:.02em;
  color:var(--ink,#16191f);font-variant-numeric:tabular-nums
}
.lpm-discount{
  font-family:var(--mono-wide,Michroma,sans-serif);
  font-size:10px;letter-spacing:.1em;color:#b98179;font-weight:500
}
.lpm-tax-note{
  font-size:12px;color:var(--mid,#737b86)
}

/* Size Selector matching screenshot 2-part boxes */
.lpm-size-head{
  display:flex;align-items:center;justify-content:space-between;
  margin-top:20px;margin-bottom:12px;
}
.lpm-size-lbl{
  font-size:14px;font-weight:500;color:var(--ink,#16191f)
}
.lpm-size-guide{
  display:inline-flex;align-items:center;gap:6px;
  font-size:13px;font-weight:500;color:var(--ink,#16191f);
  border-bottom:1px solid var(--ink,#16191f);padding-bottom:2px;
  transition:opacity .2s
}
.lpm-size-guide:hover{opacity:.65}
.lpm-sizes{
  display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;
}
.lpm-size-card{
  display:flex;flex-direction:column;align-items:stretch;overflow:hidden;
  border:1px solid rgba(22,25,31,.2);background:#fff;
  transition:border-color .2s,transform .18s;
}
.lpm-size-card:not(:disabled):hover{border-color:var(--ink,#16191f);transform:translateY(-1px)}
.lpm-size-card[aria-pressed="true"]{border-color:var(--ink,#16191f);box-shadow:0 0 0 1px var(--ink,#16191f)}
.lpm-size-card:disabled{opacity:.38;cursor:not-allowed}
.lpm-size-top{
  padding:8px 4px;text-align:center;font-size:13px;font-weight:500;
  color:var(--ink,#16191f);background:#fff;transition:background-color .2s,color .2s;
}
.lpm-size-card[aria-pressed="true"] .lpm-size-top{
  background:var(--ink,#16191f);color:#fff;
}
.lpm-size-card:disabled .lpm-size-top{text-decoration:line-through}
.lpm-size-bot{
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
  padding:6px 4px;border-top:1px solid rgba(22,25,31,.09);
  background:var(--rail,#f8f4f1);font-size:10.5px;color:var(--ink,#16191f);
  font-variant-numeric:tabular-nums;
}

.lpm-stock{
  display:flex;align-items:center;gap:8px;margin-top:12px;
  font-size:12px;color:var(--mid,#737b86)
}
.lpm-stock::before{content:"";width:7px;height:7px;border-radius:50%;background:#2f855a;flex:none}
.lpm-stock[data-tone="low"]{color:#b45309}
.lpm-stock[data-tone="low"]::before{background:#d97706}
.lpm-stock[data-tone="out"]::before{background:var(--dim,#a4adb8)}

/* Action Row */
.lpm-actions{position:relative;display:flex;align-items:center;gap:10px;margin-top:18px}
.lpm-cta{
  flex:1;height:48px;padding:0 18px;background:var(--ink,#16191f);color:#fff;
  font-family:var(--mono-wide,Michroma,sans-serif);font-size:10.5px;letter-spacing:.16em;
  text-transform:uppercase;display:grid;place-items:center;overflow:hidden;
  transition:transform .15s,background-color .3s,opacity .2s
}
.lpm-cta:hover:not(:disabled){opacity:.9}
.lpm-cta:active:not(:disabled){transform:scale(.985)}
.lpm-cta>span{
  grid-area:1/1;display:inline-flex;align-items:center;gap:8px;
  transition:opacity .25s,transform .4s cubic-bezier(.2,.8,.2,1)
}
.lpm-cta-busy,.lpm-cta-done{opacity:0;transform:translateY(70%)}
.lpm-cta[data-state="busy"] .lpm-cta-idle,.lpm-cta[data-state="done"] .lpm-cta-idle{opacity:0;transform:translateY(-70%)}
.lpm-cta[data-state="busy"] .lpm-cta-busy,.lpm-cta[data-state="done"] .lpm-cta-done{opacity:1;transform:none}
.lpm-cta[data-state="done"]{background:#245c43;color:#fff}
.lpm-cta-busy i{width:14px;height:14px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:lpm-spin .7s linear infinite}
@keyframes lpm-spin{to{transform:rotate(360deg)}}
.lpm-cta-done svg{
  width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;
  stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .42s .1s ease
}
.lpm-cta[data-state="done"] .lpm-cta-done svg{stroke-dashoffset:0}
.lpm-cta:disabled{opacity:.42;cursor:not-allowed}

.lpm-like{
  position:relative;width:48px;height:48px;flex:none;display:grid;place-items:center;
  border:1px solid rgba(22,25,31,.2);background:#fff;transition:border-color .2s
}
.lpm-like:hover{border-color:var(--ink,#16191f)}
.lpm-like>svg{width:20px;height:20px;overflow:visible}
.lpm-like>svg path{fill:none;stroke:var(--ink,#16191f);stroke-width:1.6;transition:fill .28s,stroke .28s}
.lpm-like[aria-pressed="true"]>svg path{fill:#d8a7a0;stroke:var(--lpm-like)}
.lpm-burst{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none}
.lpm-burst svg{position:absolute;left:-6px;top:-6px;width:12px;height:12px;color:var(--lpm-like);opacity:0}
.lpm-pill{
  position:absolute;right:0;bottom:calc(100% + 10px);padding:6px 12px;white-space:nowrap;
  background:var(--ink,#16191f);color:#fff;font-family:var(--mono-wide,Michroma,sans-serif);
  font-size:9px;letter-spacing:.12em;text-transform:uppercase;
  visibility:hidden;opacity:0;pointer-events:none
}
.lpm-pill b{color:#d8a7a0;font-weight:600}

/* Delivery & Pincode Row */
.lpm-deliv-row{
  display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;
}
.lpm-deliv-card{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:12px 14px;border:1px solid rgba(22,25,31,.14);background:#fff;
  min-height:54px;
}
.lpm-deliv-left{display:flex;align-items:center;gap:10px;min-width:0}
.lpm-deliv-meta{display:flex;flex-direction:column;gap:2px;font-size:12.5px;line-height:1.3}
.lpm-deliv-meta span{color:var(--mid,#737b86);font-size:11.5px}
.lpm-deliv-meta strong{font-weight:500;color:var(--ink,#16191f);font-variant-numeric:tabular-nums}
.lpm-change-btn{
  font-family:var(--mono-wide,Michroma,sans-serif);font-size:9px;letter-spacing:.1em;
  text-transform:uppercase;color:var(--ink,#16191f);border-bottom:1px solid currentColor;padding-bottom:1px;
}
.lpm-pin-form{display:flex;align-items:center;gap:6px;width:100%}
.lpm-pin-input{
  flex:1;min-width:0;border:0;border-bottom:1px solid var(--ink,#16191f);
  padding:3px 2px;font-size:13px;outline:none;background:transparent;
}

/* Express Delivery Promo Box */
.lpm-promo-box{
  margin-top:12px;padding:14px 16px 12px;
  border:1px solid rgba(22,25,31,.14);background:var(--rail,#f8f4f1);
}
.lpm-promo-content{display:flex;align-items:center;gap:14px}
.lpm-promo-icon{color:var(--ink,#16191f);flex:none;display:grid;place-items:center}
.lpm-promo-title{font-size:13.5px;font-weight:500;color:var(--ink,#16191f)}
.lpm-promo-pill{
  display:inline-block;margin-top:5px;padding:4px 10px;
  background:#fff;border:1px solid rgba(22,25,31,.12);
  font-size:11.5px;color:#8c635d;font-weight:500;
}
.lpm-promo-dots{
  display:flex;justify-content:center;gap:8px;margin-top:10px;
}
.lpm-promo-dot{
  width:6px;height:6px;border-radius:50%;background:rgba(22,25,31,.2);
  transition:background-color .2s,transform .2s
}
.lpm-promo-dot[aria-current="true"]{background:var(--ink,#16191f);transform:scale(1.25)}

/* Accordions (Product Information, Material & Care, Specifications, Seller Information) */
.lpm-accordions{
  margin-top:18px;border-top:1px solid var(--line,#e6ebf0);
}
.lpm-acc-item{
  border-bottom:1px solid var(--line,#e6ebf0);
}
.lpm-acc-trigger{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:15px 4px;text-align:left;transition:opacity .2s;
}
.lpm-acc-trigger:hover{opacity:.75}
.lpm-acc-left{display:flex;align-items:center;gap:12px}
.lpm-acc-badge{
  width:32px;height:32px;border-radius:50%;display:grid;place-items:center;
  background:var(--rail,#f8f4f1);border:1px solid rgba(22,25,31,.08);
  color:var(--ink,#16191f);flex:none;
}
.lpm-acc-label{
  font-family:var(--mono-wide,Michroma,sans-serif);
  font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink,#16191f);
}
.lpm-acc-chevron{
  width:16px;height:16px;color:var(--mid,#737b86);
  transition:transform .28s var(--ease,ease);flex:none;
}
.lpm-acc-item[data-open="true"] .lpm-acc-chevron{transform:rotate(180deg)}
.lpm-acc-panel{
  padding:0 4px 18px 48px;font-size:13.5px;line-height:1.7;color:var(--mid,#737b86);
}
.lpm-acc-panel p+p{margin-top:8px}
.lpm-spec-list{display:grid;gap:8px}
.lpm-spec-item{
  display:grid;grid-template-columns:110px 1fr;gap:12px;
  padding-bottom:6px;border-bottom:1px dashed rgba(22,25,31,.08);
}
.lpm-spec-item:last-child{border-bottom:0;padding-bottom:0}
.lpm-spec-k{color:var(--mid,#737b86);font-size:12.5px}
.lpm-spec-v{color:var(--ink,#16191f);font-weight:500;font-size:12.5px}

/* Toast & Lightbox */
.lpm-toast{
  position:fixed;left:50%;bottom:24px;translate:-50% 0;display:flex;align-items:center;gap:10px;
  padding:12px 20px;background:var(--ink,#16191f);color:#fff;
  font-family:var(--mono-wide,Michroma,sans-serif);font-size:9.5px;letter-spacing:.13em;text-transform:uppercase;
  white-space:nowrap;box-shadow:0 16px 38px rgba(22,25,31,.24);visibility:hidden;opacity:0;z-index:940
}
.lpm-toast i{width:8px;height:8px;border-radius:50%;background:#4ade80;flex:none}
.lpm-toast small{font-family:Inter,system-ui,sans-serif;text-transform:none;letter-spacing:.02em;font-size:12px;color:rgba(255,255,255,.78)}

.lpm-viewer{
  position:fixed;inset:0;z-index:960;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:24px
}
.lpm-scrim{
  position:absolute;inset:0;background:rgba(248,244,241,.86);backdrop-filter:blur(12px);
  -webkit-backdrop-filter:blur(12px);cursor:zoom-out
}
.lpm-box{position:relative;width:min(860px,100%);display:flex;flex-direction:column;gap:14px}
.lpm-vbar{display:flex;align-items:center;gap:12px;font-size:13px}
.lpm-vbar strong{font-family:var(--display,'Clash Display',sans-serif);font-weight:500;font-size:20px;letter-spacing:.03em}
.lpm-vbar span{font-family:var(--mono-wide,Michroma,sans-serif);font-size:10px;letter-spacing:.12em;color:var(--mid,#737b86);font-variant-numeric:tabular-nums}
.lpm-vbtn{
  width:40px;height:40px;display:grid;place-items:center;background:#fff;
  border:1px solid rgba(22,25,31,.16);transition:transform .2s,background-color .2s,color .2s
}
.lpm-vbtn:hover{background:var(--ink,#16191f);color:#fff}
.lpm-vbtn svg{width:18px;height:18px}
.lpm-nav-l,.lpm-nav-r{position:absolute;top:50%;translate:0 -50%}
.lpm-nav-l{left:14px}.lpm-nav-r{right:14px}
.lpm-close{margin-left:auto}
.lpm-frame{
  position:relative;aspect-ratio:16/11;max-height:70vh;width:100%;overflow:hidden;
  background:radial-gradient(60% 70% at 50% 55%,color-mix(in oklab,var(--lpm-tint) 36%,transparent),transparent 76%),#f7f5f2;
  border:1px solid rgba(22,25,31,.12);box-shadow:0 28px 70px -18px rgba(22,25,31,.22);cursor:zoom-in
}
.lpm-frame[data-zoom="true"]{cursor:zoom-out}
.lpm-frame .lpm-view{position:absolute;inset:0;width:auto;height:auto;transition:transform .42s cubic-bezier(.2,.8,.2,1)}
.lpm-rail{display:flex;gap:10px;overflow-x:auto;padding:2px}
.lpm-rail button{
  flex:none;width:68px;height:78px;padding:4px;overflow:hidden;opacity:.58;transition:opacity .2s,border-color .2s;
  background:#fff;border:1px solid rgba(22,25,31,.12)
}
.lpm-rail button[aria-current="true"]{opacity:1;border-color:var(--ink,#16191f)}

@container (max-width:960px){
  .lpm-body{grid-template-columns:1fr;row-gap:26px;padding:20px 16px 40px}
  .lpm-showcase{position:static}
  .lpm-stage{height:clamp(320px,82vw,460px);min-height:300px}
  .lpm-word{font-size:17cqw}
  .lpm-sizes{grid-template-columns:repeat(3,minmax(0,1fr))}
  .lpm-deliv-row{grid-template-columns:1fr}
  .lpm-acc-panel{padding:0 4px 16px 4px}
  .lpm-viewer{padding:14px}
  .lpm-frame{aspect-ratio:4/4.2}
}
@media (prefers-reduced-motion: reduce){
  .lpm-pdp-root *{transition:none!important;animation:none!important}
}
`}</style>

      {variants.map((vv, i) => (
        <span
          key={i}
          className="lpm-bg"
          data-on={i === active}
          style={{ ["--t" as string]: tintOf(vv) }}
          aria-hidden="true"
        />
      ))}

      <div className="lpm-body">
        {/* Left: Interactive Garment Stage & Gallery Thumbnails */}
        <div className="lpm-showcase">
          <div className="lpm-stage-shell">
            <div className="lpm-stage-top">
              <p className="lpm-eyebrow">{eyebrow}</p>
              <span className="lpm-stage-edition">{variants[active]?.name}</span>
            </div>

            <div
              className="lpm-stage"
              ref={stageRef}
              onPointerDown={onStageDown}
              onPointerMove={onStageMove}
              onPointerUp={onStageUp}
              onPointerCancel={onStageUp}
              onClick={() => {
                if (lastPointer.current === "touch") openViewer(0)
              }}
            >
              {variants.map((vv, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    wordRefs.current[i] = el
                  }}
                  className="lpm-word"
                  style={{
                    ["--t" as string]: tintOf(vv),
                    visibility: i === active ? "visible" : "hidden",
                  }}
                  aria-hidden="true"
                >
                  {vv.backdropWord ?? vv.name}
                </span>
              ))}

              <span className="lpm-floor" ref={floorRef} aria-hidden="true" />

              <div className="lpm-float" ref={floatRef}>
                <div className="lpm-tilt" ref={tiltRef}>
                  {variants.map((vv, i) => (
                    <img
                      key={i}
                      ref={(el) => {
                        pieceRefs.current[i] = el
                      }}
                      className="lpm-piece"
                      src={vv.src}
                      alt={i === active ? `${title} — ${vv.name}` : ""}
                      aria-hidden={i === active ? undefined : true}
                      draggable={false}
                      style={{ visibility: i === active ? "visible" : "hidden" }}
                    />
                  ))}
                  <span
                    className="lpm-piece lpm-sheen"
                    ref={sheenRef}
                    aria-hidden="true"
                    style={{
                      WebkitMaskImage: `url("${variants[active]?.src}")`,
                      maskImage: `url("${variants[active]?.src}")`,
                    }}
                  />
                </div>
              </div>

              <span className="lpm-loupe" ref={loupeRef} aria-hidden="true">
                <span ref={loupeImgRef} />
              </span>

              <span className="lpm-hint" data-seen={hintSeen} aria-hidden="true">
                <span className="lpm-hint-fine">Hold to inspect fabric</span>
                <span className="lpm-hint-touch">Tap to open gallery</span>
              </span>
            </div>

            <div className="lpm-stage-foot">
              <div className="lpm-thumbs">
                <span className="lpm-thumbset" ref={thumbsRef}>
                  {views.slice(0, 3).map((vw, i) => (
                    <button
                      key={i}
                      type="button"
                      className="lpm-thumb"
                      aria-label={`View ${vw.label ?? `photo ${i + 1}`}`}
                      onClick={() => openViewer(i)}
                    >
                      <span className="lpm-view" style={viewStyle(vw)} />
                    </button>
                  ))}
                </span>
                {more > 0 && (
                  <button
                    type="button"
                    className="lpm-more"
                    aria-label={`View all ${views.length} photos`}
                    onClick={() => openViewer(3)}
                  >
                    +{more}
                  </button>
                )}
              </div>

              {variants.length > 0 && (
                <div className="lpm-swatches-wrap">
                  <span className="lpm-swatches-lbl">View</span>
                  <div className="lpm-swatches" role="group" aria-label="Edition and view">
                    {variants.map((vv, i) => (
                      <button
                        key={i}
                        type="button"
                        className="lpm-swatch"
                        aria-pressed={i === active}
                        aria-label={vv.name}
                        title={vv.name}
                        style={{ ["--sw" as string]: vv.swatch }}
                        onClick={() => pick(i)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Structured Clothing Details Panel (Reference Layout in Label PJ Mittal Theme) */}
        <div className="lpm-buy">
          <h1 className="lpm-title">{title}</h1>

          <div className="lpm-rating-row">
            <Stars value={rating} />
            <span className="lpm-rating-val">{rating.toFixed(1)}</span>
            <span className="lpm-rating-cnt">({reviewCount})</span>
          </div>

          <div className="lpm-sku">
            Sku: {sku}-{size || "S"}
          </div>

          <div className="lpm-price-band" aria-live="polite">
            {resolvedCompareAt && (
              <span className="lpm-compare-price">
                {currency + resolvedCompareAt.toLocaleString("en-US")}
              </span>
            )}
            <span className="lpm-price" ref={priceRef}>
              {currency + firstPrice.current.toLocaleString("en-US")}
            </span>
            {discountPct > 0 && <span className="lpm-discount">{discountPct}% OFF</span>}
            <span className="lpm-tax-note">Inclusive Of All Taxes</span>
          </div>

          {/* Size Selector */}
          <div className="lpm-size-head">
            <span className="lpm-size-lbl">Size:</span>
            {onOpenSizeGuide && (
              <button type="button" className="lpm-size-guide" onClick={onOpenSizeGuide}>
                <RulerIcon />
                <span>View Size Chart</span>
              </button>
            )}
          </div>

          <div className="lpm-sizes" role="group" aria-label="Clothing size">
            {sizes.map((s) => {
              const info = avail(active, s.label)
              return (
                <button
                  key={s.label}
                  type="button"
                  className="lpm-size-card"
                  aria-pressed={size === s.label}
                  disabled={info.soldOut}
                  aria-label={
                    info.soldOut ? `Size ${s.label}, sold out` : `Size ${s.label}, ${deliveryBadge}`
                  }
                  onClick={() => setSize(s.label)}
                >
                  <span className="lpm-size-top">{s.label}</span>
                  <span className="lpm-size-bot">
                    <TruckIcon size={13} />
                    <span>{info.soldOut ? "Out" : deliveryBadge}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <span className="lpm-stock" data-tone={stockTone} aria-live="polite">
            {stockText}
          </span>

          {/* Add to Cart + Heart */}
          <div className="lpm-actions">
            <button
              type="button"
              className="lpm-cta"
              data-state={cart}
              onClick={addToCart}
              disabled={here.soldOut}
              aria-live="polite"
            >
              <span className="lpm-cta-idle">{here.soldOut ? "SOLD OUT" : "ADD TO CART"}</span>
              <span className="lpm-cta-busy" aria-hidden="true">
                <i />
              </span>
              <span className="lpm-cta-done">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12.5l4.2 4.2L19 7" />
                </svg>
                ADDED
              </span>
            </button>

            <button
              ref={likeRef}
              type="button"
              className="lpm-like"
              aria-pressed={liked}
              aria-label={liked ? "Remove from saved pieces" : "Save to archive"}
              onClick={like}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={HEART} />
              </svg>
              <span className="lpm-burst" ref={burstRef} aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <svg key={i} viewBox="0 0 24 24">
                    <path d={HEART} fill="currentColor" />
                  </svg>
                ))}
              </span>
            </button>

            <span className="lpm-pill" ref={pillRef} role="status" aria-live="polite">
              {liked ? <b>♥ </b> : null}
              {likeMsg}
            </span>
          </div>

          {/* Delivering To + 48 Hours Delivery Row */}
          <div className="lpm-deliv-row">
            <div className="lpm-deliv-card">
              {editingPin ? (
                <form
                  className="lpm-pin-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const cleaned = pinDraft.trim()
                    if (cleaned) setPincode(cleaned)
                    setEditingPin(false)
                  }}
                >
                  <input
                    className="lpm-pin-input"
                    type="text"
                    maxLength={10}
                    value={pinDraft}
                    onChange={(e) => setPinDraft(e.target.value)}
                    placeholder="Enter pincode"
                    aria-label="Delivery pincode"
                    autoFocus
                  />
                  <button type="submit" className="lpm-change-btn">
                    APPLY
                  </button>
                </form>
              ) : (
                <>
                  <div className="lpm-deliv-left">
                    <PinIcon />
                    <div className="lpm-deliv-meta">
                      <span>Delivering to:</span>
                      <strong>{pincode}</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="lpm-change-btn"
                    onClick={() => {
                      setPinDraft(pincode)
                      setEditingPin(true)
                    }}
                  >
                    CHANGE
                  </button>
                </>
              )}
            </div>

            <div className="lpm-deliv-card">
              <div className="lpm-deliv-left">
                <TruckIcon size={18} />
                <div className="lpm-deliv-meta">
                  <strong>{deliveryHoursText}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Express Delivery Highlight Card */}
          <div className="lpm-promo-box" aria-live="polite">
            <div className="lpm-promo-content">
              <span className="lpm-promo-icon">
                <TruckIcon size={24} />
              </span>
              <div>
                <div className="lpm-promo-title">{promoSlides[promoSlide].title}</div>
                <span className="lpm-promo-pill">{promoSlides[promoSlide].pill}</span>
              </div>
            </div>
            <div className="lpm-promo-dots" role="tablist" aria-label="Delivery benefits">
              {promoSlides.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  className="lpm-promo-dot"
                  aria-label={slide.title}
                  aria-current={idx === promoSlide}
                  onClick={() => setPromoSlide(idx)}
                />
              ))}
            </div>
          </div>

          {/* 4 Collapsible Accordions matching screenshot */}
          <div className="lpm-accordions">
            {/* 1. PRODUCT INFORMATION */}
            <div className="lpm-acc-item" data-open={openSection === "info"}>
              <button
                type="button"
                className="lpm-acc-trigger"
                aria-expanded={openSection === "info"}
                onClick={() => toggleAccordion("info")}
              >
                <span className="lpm-acc-left">
                  <span className="lpm-acc-badge" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                      <path d="M14 2v6h6M8 13h8M8 17h6" />
                    </svg>
                  </span>
                  <span className="lpm-acc-label">PRODUCT INFORMATION</span>
                </span>
                <svg className="lpm-acc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {openSection === "info" && (
                <div className="lpm-acc-panel">
                  <p>{description}</p>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Fit &amp; Proportion:</strong> {fit}.{" "}
                    {modelNote}.
                  </p>
                </div>
              )}
            </div>

            {/* 2. MATERIAL & CARE */}
            <div className="lpm-acc-item" data-open={openSection === "material"}>
              <button
                type="button"
                className="lpm-acc-trigger"
                aria-expanded={openSection === "material"}
                onClick={() => toggleAccordion("material")}
              >
                <span className="lpm-acc-left">
                  <span className="lpm-acc-badge" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <rect x="3" y="3" width="18" height="18" rx="1" />
                      <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
                    </svg>
                  </span>
                  <span className="lpm-acc-label">MATERIAL &amp; CARE</span>
                </span>
                <svg className="lpm-acc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {openSection === "material" && (
                <div className="lpm-acc-panel">
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Composition:</strong> {fabric}
                  </p>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Craftsmanship:</strong> {craft}
                  </p>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Care:</strong> {care}
                  </p>
                </div>
              )}
            </div>

            {/* 3. SPECIFICATIONS */}
            <div className="lpm-acc-item" data-open={openSection === "specs"}>
              <button
                type="button"
                className="lpm-acc-trigger"
                aria-expanded={openSection === "specs"}
                onClick={() => toggleAccordion("specs")}
              >
                <span className="lpm-acc-left">
                  <span className="lpm-acc-badge" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12" />
                    </svg>
                  </span>
                  <span className="lpm-acc-label">SPECIFICATIONS</span>
                </span>
                <svg className="lpm-acc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {openSection === "specs" && (
                <div className="lpm-acc-panel">
                  <div className="lpm-spec-list">
                    <div className="lpm-spec-item">
                      <span className="lpm-spec-k">SKU</span>
                      <span className="lpm-spec-v">
                        {sku}-{size || "S"}
                      </span>
                    </div>
                    {specifications.map((sp) => (
                      <div key={sp.label} className="lpm-spec-item">
                        <span className="lpm-spec-k">{sp.label}</span>
                        <span className="lpm-spec-v">{sp.value}</span>
                      </div>
                    ))}
                    <div className="lpm-spec-item">
                      <span className="lpm-spec-k">Dispatch</span>
                      <span className="lpm-spec-v">{delivery}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. SELLER INFORMATION */}
            <div className="lpm-acc-item" data-open={openSection === "seller"}>
              <button
                type="button"
                className="lpm-acc-trigger"
                aria-expanded={openSection === "seller"}
                onClick={() => toggleAccordion("seller")}
              >
                <span className="lpm-acc-left">
                  <span className="lpm-acc-badge" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <span className="lpm-acc-label">SELLER INFORMATION</span>
                </span>
                <svg className="lpm-acc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {openSection === "seller" && (
                <div className="lpm-acc-panel">
                  <p>{sellerInfo}</p>
                  <p>{delivery}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="lpm-toast" ref={toastRef} role="status" aria-live="polite">
        <i aria-hidden="true" />
        <span>{toast}</span>
        {toastNote && <small>· {toastNote}</small>}
      </div>

      {viewer !== null && views[viewer] && (
        <div className="lpm-viewer" role="dialog" aria-modal="true" aria-label={`${title} gallery`}>
          <button
            type="button"
            className="lpm-scrim"
            aria-label="Close gallery"
            tabIndex={-1}
            onClick={closeViewer}
          />
          <div className="lpm-box" ref={boxRef}>
            <div className="lpm-vbar">
              <strong>{views[viewer].label ?? "Detail View"}</strong>
              <span>
                {viewer + 1} / {views.length}
              </span>
              <button
                ref={closeRef}
                type="button"
                className="lpm-vbtn lpm-close"
                aria-label="Close gallery"
                onClick={closeViewer}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div
              className="lpm-frame"
              ref={frameRef}
              data-zoom={vZoom}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("button")) return
                setVZoom((z) => !z)
              }}
              onPointerMove={(e) => {
                if (!vZoom) return
                const r = e.currentTarget.getBoundingClientRect()
                const el = e.currentTarget.firstElementChild as HTMLElement | null
                if (el) {
                  el.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`
                }
              }}
            >
              <span
                className="lpm-view"
                style={{
                  ...viewStyle(views[viewer]),
                  transform: `${views[viewer].mirror ? "scaleX(-1) " : ""}scale(${vZoom ? 2.2 : 1})`,
                }}
                role="img"
                aria-label={`${v?.name} ${views[viewer].label ?? ""}`}
              />
              <button
                type="button"
                className="lpm-vbtn lpm-nav-l"
                aria-label="Previous photo"
                onClick={() => step(-1)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button
                type="button"
                className="lpm-vbtn lpm-nav-r"
                aria-label="Next photo"
                onClick={() => step(1)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="lpm-rail">
              {views.map((vw, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show ${vw.label ?? `photo ${i + 1}`}`}
                  aria-current={i === viewer}
                  onClick={() => {
                    setVZoom(false)
                    setViewer(i)
                  }}
                >
                  <span className="lpm-view" style={viewStyle(vw)} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
