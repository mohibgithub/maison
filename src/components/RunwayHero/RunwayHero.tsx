import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { FIRST_LOOK_NUMBER } from '../../data/demoCollections';
import { useStorefront } from '../../context/StorefrontContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const KX = [1.2, 0.744, 0.496, 0.346, 0.235, 0.15, 0.085];
const MOBILE_KX = [1.15, 0.62, 0.44, 0.32, 0.22, 0.15, 0.08];
const KF = [1.14, 0.89, 0.777, 0.704, 0.651, 0.616, 0.59];
const KH = [1.18, 0.832, 0.574, 0.436, 0.334, 0.258, 0.19];
const KB = [0, 0, 1.5, 4, 8, 12, 17];
const KO = [1, 1, 1, 1, 0.86, 0.5, 0];

const wrap = (x: number, n: number) => ((x % n) + n) % n;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export default function RunwayHero() {
  const { runwayLooks, products, addToCart, toggleSaved, isSaved } = useStorefront();
  const reducedMotion = useReducedMotion();
  const navigate = useNavigate();

  const stageRef = React.useRef<HTMLElement | null>(null);
  const railRef = React.useRef<HTMLElement | null>(null);
  const ringRef = React.useRef<HTMLDivElement | null>(null);
  const rollRef = React.useRef<HTMLSpanElement | null>(null);
  const modelRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);

  const [looksReady, setLooksReady] = React.useState(false);
  const [railReady, setRailReady] = React.useState(false);
  const [ringShow, setRingShow] = React.useState(false);
  const [ringDrag, setRingDrag] = React.useState(false);

  const N = runwayLooks.length;

  const cardMeta = React.useMemo(() => {
    const lookCounts = new Array(N).fill(0);
    const items = products.map((prod) => {
      const lookIdx = prod.lookNumber - FIRST_LOOK_NUMBER;
      const j = lookCounts[lookIdx]++;
      return { prod, lookIdx, j, n: 0 };
    });
    items.forEach((it) => {
      it.n = lookCounts[it.lookIdx];
    });
    return items;
  }, [products, N]);

  // Preload look images & item images for smooth fade-in
  React.useEffect(() => {
    let active = true;
    const preload = (urls: string[], onDone: () => void) => {
      let left = urls.length;
      if (left === 0) {
        onDone();
        return;
      }
      const one = () => {
        if (--left <= 0 && active) onDone();
      };
      urls.forEach((u) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = u;
        if (img.decode) img.decode().then(one).catch(one);
        else {
          img.onload = one;
          img.onerror = one;
        }
      });
      const timer = window.setTimeout(() => {
        if (active) onDone();
      }, 2200);
      return () => window.clearTimeout(timer);
    };

    const c1 = preload(
      runwayLooks.map((l) => l.image),
      () => setLooksReady(true),
    );
    const c2 = preload(
      products.map((p) => p.featuredImage),
      () => setRailReady(true),
    );
    return () => {
      active = false;
      c1?.();
      c2?.();
    };
  }, [runwayLooks, products]);

  // Mutable animation state kept inside effect
  const animState = React.useRef({
    W: 0,
    H: 0,
    base: 0,
    cardS: 0,
    side: false,
    dirty: true,
    p: 0,
    target: 0,
    last: 0,
    mx: 0,
    my: 0,
    cx: 0,
    cy: 0,
    down: false,
    sx: 0,
    st: 0,
    moved: 0,
    wheelT: 0 as number,
    railDown: false,
    railSx: 0,
    railSt: 0,
    railMoved: 0,
  });

  React.useEffect(() => {
    const stage = stageRef.current;
    const rail = railRef.current;
    const ring = ringRef.current;
    const roll = rollRef.current;
    if (!stage || !rail || !ring || !roll) return;

    const s = animState.current;
    const modelCache = runwayLooks.map(() => ({ f: '', o: '' }));

    const size = () => {
      s.W = stage.clientWidth;
      s.H = stage.clientHeight;
      s.base = s.H * 1.2;
      s.side = window.innerWidth <= 820;
      modelRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = runwayLooks[i]?.aspectRatio ?? 0.36;
        el.style.width = `${s.base * r}px`;
        el.style.height = `${s.base}px`;
      });
      s.cardS = s.side ? 160 : rail.clientHeight / 3;
      cardRefs.current.forEach((el) => {
        if (!el) return;
        el.style.height = s.side ? '100%' : `${s.cardS}px`;
        if (!s.side) el.style.width = '';
      });
      if (roll.firstElementChild) {
        roll.style.setProperty(
          '--h',
          String(roll.firstElementChild.getBoundingClientRect().height),
        );
      }
      s.dirty = true;
    };

    const paint = () => {
      const curKX = s.side ? MOBILE_KX : KX;
      modelRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = runwayLooks[i]?.aspectRatio ?? 0.36;
        let d = wrap(i - s.p, N);
        if (d > N - 1) d -= N;
        const k = clamp(d + 1, 0, 6);
        const a = Math.floor(k);
        const b = Math.min(6, a + 1);
        const t = k - a;
        const mix = (A: number[]) => A[a] + (A[b] - A[a]) * t;
        const h = mix(KH) * s.H;
        const scale = h / (s.base || 1);
        const w = h * r;
        const x = mix(curKX) * s.W - w / 2;
        const y = mix(KF) * s.H - h;
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${scale.toFixed(4)})`;
        const f = mix(KB) / (scale || 1);
        const fs = f < 0.2 ? 'none' : `blur(${f.toFixed(1)}px)`;
        const o = mix(KO).toFixed(3);
        if (fs !== modelCache[i].f) {
          modelCache[i].f = fs;
          el.style.filter = fs;
        }
        if (o !== modelCache[i].o) {
          modelCache[i].o = o;
          el.style.opacity = o;
        }
        el.style.zIndex = String(100 - Math.round(d * 10));
      });

      const rh = s.side ? rail.clientWidth : rail.clientHeight;
      const pw = wrap(s.p, N);
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const meta = cardMeta[idx];
        if (!meta) return;
        let d = meta.lookIdx - pw;
        d = ((d + N / 2) % N + N) % N - N / 2;
        let pos: number;
        if (s.side) {
          const rw = rail.clientWidth;
          let cardW: number;
          let off: number;
          if (meta.n >= 3) {
            cardW = rw / meta.n;
            off = 0;
          } else if (meta.n === 2) {
            cardW = Math.min(180, rw / 2);
            off = (rw - 2 * cardW) / 2;
          } else {
            cardW = Math.min(220, rw * 0.7);
            off = (rw - cardW) / 2;
          }
          pos = off + meta.j * cardW + d * rh;
          el.style.width = `${cardW.toFixed(1)}px`;
          el.style.transform = `translate3d(${pos.toFixed(1)}px,0,0)`;
        } else {
          el.style.width = '';
          const off = ((rail.clientHeight / (s.cardS || 1) - meta.n) / 2) * s.cardS;
          pos = off + meta.j * s.cardS + d * rh;
          el.style.transform = `translate3d(0,${pos.toFixed(1)}px,0)`;
        }
        const op = Math.max(0, 1 - Math.abs(d) * 1.35);
        el.style.opacity = op.toFixed(3);
        el.style.pointerEvents = op > 0.6 ? 'auto' : 'none';
        el.style.visibility = op <= 0 ? 'hidden' : 'visible';
      });

      const firstB = roll.firstElementChild as HTMLElement | null;
      if (firstB) {
        roll.style.transform = `translate3d(0,${(-wrap(s.p, N) * firstB.offsetHeight).toFixed(1)}px,0)`;
      }
    };

    let rafId = 0;
    const loop = (now: number) => {
      const dt = Math.min(50, now - s.last) || 16;
      s.last = now;
      const was = s.p;
      if (reducedMotion) s.p = s.target;
      else s.p += (s.target - s.p) * (1 - Math.exp(-dt * 0.0072));
      if (Math.abs(s.target - s.p) < 0.0004) s.p = s.target;
      if (s.p !== was || s.dirty) {
        s.dirty = false;
        paint();
      }
      s.cx += (s.mx - s.cx) * 0.32;
      s.cy += (s.my - s.cy) * 0.32;
      ring.style.transform = `translate3d(${s.cx.toFixed(1)}px,${s.cy.toFixed(1)}px,0)`;
      rafId = window.requestAnimationFrame(loop);
    };

    const PULL = () => Math.max(150, s.W * 0.2);

    const onStageEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setRingShow(true);
    };
    const onStageLeave = () => setRingShow(false);
    const onStageMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      s.mx = e.clientX - r.left;
      s.my = e.clientY - r.top;
      if (!s.down) return;
      const dx = e.clientX - s.sx;
      s.moved = Math.max(s.moved, Math.abs(dx));
      s.target = s.st + dx / PULL();
    };
    const onStageDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('a')) return;
      s.down = true;
      s.sx = e.clientX;
      s.st = s.target;
      s.moved = 0;
      stage.setPointerCapture(e.pointerId);
      setRingDrag(true);
    };
    const releaseStage = (e: PointerEvent) => {
      if (!s.down) return;
      s.down = false;
      setRingDrag(false);
      if (s.moved < 6) {
        const hit = document
          .elementsFromPoint(e.clientX, e.clientY)
          .find((x) => x.classList && x.classList.contains('m')) as HTMLElement | undefined;
        if (hit) {
          let d = wrap(Number(hit.dataset.i) - s.target, N);
          d = Math.round(d);
          if (d > 0 && d < N) s.target = Math.round(s.target) + d;
        }
      } else {
        s.target = Math.round(s.target);
      }
    };
    const onStageWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        s.target += clamp(e.deltaX + e.deltaY, -120, 120) / 420;
        window.clearTimeout(s.wheelT);
        s.wheelT = window.setTimeout(() => {
          s.target = Math.round(s.target);
        }, 150);
      }
    };

    const onRailDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('button')) return;
      s.railDown = true;
      s.railSx = e.clientX;
      s.railSt = s.target;
      s.railMoved = 0;
      rail.setPointerCapture(e.pointerId);
    };
    const onRailMove = (e: PointerEvent) => {
      if (!s.railDown) return;
      const dx = e.clientX - s.railSx;
      s.railMoved = Math.max(s.railMoved, Math.abs(dx));
      s.target = s.railSt - dx / ((rail.clientWidth || 1) * 0.75);
    };
    const onRailRelease = () => {
      if (!s.railDown) return;
      s.railDown = false;
      s.target = Math.round(s.target);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (
        e.key === 'ArrowRight' ||
        (e.key === 'ArrowDown' && document.activeElement === stage)
      ) {
        e.preventDefault();
        s.target = Math.round(s.target) + 1;
      }
      if (
        e.key === 'ArrowLeft' ||
        (e.key === 'ArrowUp' && document.activeElement === stage)
      ) {
        e.preventDefault();
        s.target = Math.round(s.target) - 1;
      }
    };

    size();
    paint();

    window.addEventListener('resize', size);
    window.addEventListener('keydown', onKeyDown);
    stage.addEventListener('pointerenter', onStageEnter);
    stage.addEventListener('pointerleave', onStageLeave);
    stage.addEventListener('pointermove', onStageMove);
    stage.addEventListener('pointerdown', onStageDown);
    stage.addEventListener('pointerup', releaseStage);
    stage.addEventListener('pointercancel', releaseStage);
    stage.addEventListener('wheel', onStageWheel, { passive: false });
    rail.addEventListener('pointerdown', onRailDown);
    rail.addEventListener('pointermove', onRailMove);
    rail.addEventListener('pointerup', onRailRelease);
    rail.addEventListener('pointercancel', onRailRelease);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        size();
        paint();
      });
    }

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(s.wheelT);
      window.removeEventListener('resize', size);
      window.removeEventListener('keydown', onKeyDown);
      stage.removeEventListener('pointerenter', onStageEnter);
      stage.removeEventListener('pointerleave', onStageLeave);
      stage.removeEventListener('pointermove', onStageMove);
      stage.removeEventListener('pointerdown', onStageDown);
      stage.removeEventListener('pointerup', releaseStage);
      stage.removeEventListener('pointercancel', releaseStage);
      stage.removeEventListener('wheel', onStageWheel);
      rail.removeEventListener('pointerdown', onRailDown);
      rail.removeEventListener('pointermove', onRailMove);
      rail.removeEventListener('pointerup', onRailRelease);
      rail.removeEventListener('pointercancel', onRailRelease);
    };
  }, [runwayLooks, cardMeta, N, reducedMotion]);

  return (
    <div className="page" id="runway">
      <main className="runway-main">
        <section
          ref={stageRef}
          className="stage"
          id="stage"
          aria-label="Runway looks. Drag, swipe or use the arrow keys to change look."
          tabIndex={0}
        >
          <div className={`line${looksReady ? ' ready' : ''}`} id="line">
            {runwayLooks.map((look, i) => (
              <div
                key={look.lookNumber}
                ref={(el) => {
                  modelRefs.current[i] = el;
                }}
                className="m"
                data-i={i}
              >
                <img
                  src={look.image}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  draggable={false}
                  data-pic=""
                />
              </div>
            ))}
          </div>

          <div className="intro">
            <h2>Label PJ Mittal</h2>
            <p>
              A study in softness and strength. The new season collection from Label PJ Mittal
              blends delicate textures and modern silhouettes, crafted for a more beautiful
              tomorrow.
            </p>
          </div>

          <div className="tag">
            <div className="look" aria-live="polite">
              <span>Look</span>
              <span className="win">
                <span ref={rollRef} className="roll" id="roll">
                  {Array.from({ length: N + 1 }, (_, i) => (
                    <b key={i}>{FIRST_LOOK_NUMBER + (i % N)}</b>
                  ))}
                </span>
              </span>
            </div>
            <a
              className="shop wide"
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('collections')
                  ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
              }}
            >
              Shop the look
            </a>
          </div>

          <div
            ref={ringRef}
            className={`ring${ringShow ? ' show' : ''}${ringDrag ? ' drag' : ''}`}
            id="ring"
          />
        </section>

        <aside
          ref={railRef}
          className={`rail${railReady ? ' ready' : ''}`}
          id="rail"
          aria-label="Pieces in this look"
        >
          {cardMeta.map(({ prod }, i) => {
            const saved = isSaved(prod.legacyIndex);
            return (
              <article
                key={prod.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`card${i % 2 ? ' alt' : ''}`}
                data-idx={prod.legacyIndex}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('button')) return;
                  if (animState.current.railMoved < 6) {
                    navigate(`/product?id=${prod.legacyIndex}`);
                  }
                }}
              >
                <button
                  type="button"
                  className="fav"
                  aria-pressed={saved}
                  aria-label={`Save ${prod.title}`}
                  data-idx={prod.legacyIndex}
                  onClick={() => toggleSaved(prod.legacyIndex)}
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.600 4.600 0 0 1 20.500 9C20.500 15 12 20 12 20Z" />
                  </svg>
                </button>
                <span className="shot">
                  <img
                    src={prod.featuredImage}
                    alt={prod.title}
                    decoding="async"
                    draggable={false}
                    data-pic=""
                  />
                </span>
                <div className="meta">
                  <h3 className="wide">{prod.title}</h3>
                  <span>{prod.price.formatted}</span>
                  <button
                    type="button"
                    className="add"
                    aria-label={`Add ${prod.title} to cart`}
                    data-idx={prod.legacyIndex}
                    onClick={(e) =>
                      addToCart(prod, {
                        sourceEl: e.currentTarget,
                      })
                    }
                  />
                </div>
              </article>
            );
          })}
        </aside>
      </main>
    </div>
  );
}
