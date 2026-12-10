import * as React from 'react';
import gsap from 'gsap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MEGA_MENU_CATEGORIES } from '../../data/demoCollections';
import { useStorefront } from '../../context/StorefrontContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function Header() {
  const {
    cart,
    savedIds,
    openDrawer,
    openModal,
    bagButtonRef,
    savedBadgeRef,
    cartBadgeRef,
  } = useStorefront();
  const reducedMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  const headerRef = React.useRef<HTMLElement | null>(null);
  const mainNavRef = React.useRef<HTMLElement | null>(null);
  const menuToggleRef = React.useRef<HTMLButtonElement | null>(null);
  const offerTrackRef = React.useRef<HTMLDivElement | null>(null);
  const closeTimerRef = React.useRef<number | null>(null);

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openMenuId, setOpenMenuId] = React.useState<string | null>(null);

  const isDesktop = () =>
    typeof window !== 'undefined' && window.matchMedia('(min-width:1101px)').matches;

  const cancelNavClose = React.useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeNavigation = React.useCallback(() => {
    cancelNavClose();
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [cancelNavClose]);

  const scheduleNavClose = React.useCallback(
    (id: string) => {
      cancelNavClose();
      closeTimerRef.current = window.setTimeout(() => {
        if (isDesktop()) {
          setOpenMenuId((cur) => (cur === id ? null : cur));
        }
      }, 250);
    },
    [cancelNavClose],
  );

  // Sync --header-height CSS variable
  React.useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const sync = () => {
      document.documentElement.style.setProperty(
        '--header-height',
        `${el.getBoundingClientRect().height}px`,
      );
    };
    sync();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(sync);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', sync, { passive: true });
    return () => window.removeEventListener('resize', sync);
  }, []);

  // Scroll shrink class
  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP marquee offer-strip animation
  React.useEffect(() => {
    const offerTrack = offerTrackRef.current;
    if (!offerTrack || reducedMotion) return;
    const offerSet = offerTrack.querySelector<HTMLElement>('.offer-set');
    if (!offerSet) return;

    const animateOffer = () => {
      gsap.killTweensOf(offerTrack);
      offerTrack.querySelectorAll('[data-offer-clone]').forEach((clone) => clone.remove());
      while (offerTrack.scrollWidth < window.innerWidth + offerSet.offsetWidth) {
        const clone = offerSet.cloneNode(true) as HTMLElement;
        clone.setAttribute('aria-hidden', 'true');
        clone.dataset.offerClone = '';
        offerTrack.append(clone);
      }
      gsap.fromTo(
        offerTrack,
        { x: 0 },
        {
          x: -offerSet.offsetWidth,
          duration: Math.max(14, offerSet.offsetWidth / 27),
          ease: 'none',
          repeat: -1,
        },
      );
    };

    animateOffer();
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(animateOffer, 120);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
      gsap.killTweensOf(offerTrack);
      offerTrack.querySelectorAll('[data-offer-clone]').forEach((clone) => clone.remove());
    };
  }, [reducedMotion]);

  // Outside click & Escape for mega menu / mobile menu
  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!mainNavRef.current?.contains(target) && !menuToggleRef.current?.contains(target)) {
        closeNavigation();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (mobileOpen || openMenuId !== null)) {
        closeNavigation();
        menuToggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width:1101px)');
    const onChange = () => closeNavigation();

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    mq.addEventListener('change', onChange);
    return () => {
      cancelNavClose();
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
      mq.removeEventListener('change', onChange);
    };
  }, [mobileOpen, openMenuId, closeNavigation, cancelNavClose]);

  const handleHashLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeNavigation();
    if (!href.startsWith('/#')) return;
    const hashId = href.slice(2);
    if (location.pathname === '/' || location.pathname === '/index.html') {
      e.preventDefault();
      document.getElementById(hashId)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    } else {
      e.preventDefault();
      navigate(`/#${hashId}`);
    }
  };

  return (
    <header ref={headerRef} className={`site-nav-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="r1">
        <Link
          className="brand"
          to="/#runway"
          aria-label="Label PJ Mittal home"
          onClick={(e) => handleHashLink(e, '/#runway')}
        >
          Label PJ Mittal
        </Link>

        <nav
          ref={mainNavRef}
          className={`tabs wide${mobileOpen ? ' mobile-open' : ''}`}
          id="mainNav"
          aria-label="Shop categories"
        >
          <ul className="nav-list">
            {MEGA_MENU_CATEGORIES.map((cat) => {
              const isOpen = openMenuId === cat.id;
              return (
                <li
                  key={cat.id}
                  className={`nav-item${isOpen ? ' is-open' : ''}`}
                  data-menu-item
                  onMouseEnter={() => {
                    if (isDesktop()) {
                      cancelNavClose();
                      setOpenMenuId(cat.id);
                    }
                  }}
                  onMouseLeave={() => {
                    if (isDesktop()) scheduleNavClose(cat.id);
                  }}
                  onFocus={() => {
                    if (isDesktop()) {
                      cancelNavClose();
                      setOpenMenuId(cat.id);
                    }
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node) && isDesktop()) {
                      scheduleNavClose(cat.id);
                    }
                  }}
                >
                  <button
                    type="button"
                    className="nav-trigger"
                    aria-expanded={isOpen}
                    aria-controls={cat.id}
                    onClick={() => {
                      cancelNavClose();
                      if (isDesktop()) setOpenMenuId(cat.id);
                      else setOpenMenuId(isOpen ? null : cat.id);
                    }}
                  >
                    <span>{cat.label}</span>
                    <span className="nav-chevron" aria-hidden="true" />
                  </button>

                  <div
                    className="mega-menu"
                    id={cat.id}
                    aria-label={`${cat.label} menu`}
                    aria-hidden={!isOpen}
                    onMouseEnter={cancelNavClose}
                    onMouseLeave={() => {
                      if (isDesktop()) scheduleNavClose(cat.id);
                    }}
                  >
                    <div className="mega-columns">
                      {cat.columns.map((col) => (
                        <section key={col.heading} className="mega-group">
                          <h3>{col.heading}</h3>
                          <ul>
                            {col.links.map((lnk) => (
                              <li key={lnk.label}>
                                <a
                                  href={lnk.href}
                                  onClick={(e) => handleHashLink(e, lnk.href)}
                                >
                                  {lnk.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                    <div className="mega-feature-grid">
                      {cat.features.map((feat) => (
                        <a
                          key={feat.title}
                          className="mega-feature"
                          href={feat.href}
                          onClick={(e) => handleHashLink(e, feat.href)}
                        >
                          <img src={feat.image} alt="" loading="lazy" decoding="async" />
                          <span>{feat.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
            <li>
              <a
                className="nav-sale"
                href="/#price-edit"
                onClick={(e) => handleHashLink(e, '/#price-edit')}
              >
                Sale
              </a>
            </li>
          </ul>
        </nav>

        <div className="acct wide">
          <button
            ref={menuToggleRef}
            type="button"
            className="menu-toggle"
            id="menuToggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mainNav"
            onClick={() => {
              if (mobileOpen) closeNavigation();
              else setMobileOpen(true);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          </button>

          <button type="button" id="btnLogin" onClick={() => openModal('login')}>
            Login
          </button>

          <button
            type="button"
            id="btnSearch"
            aria-label="Search"
            onClick={() => openModal('search')}
          >
            <svg viewBox="0 0 24 24">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5" />
            </svg>
          </button>

          <button
            type="button"
            id="btnSaved"
            aria-label={`Saved, ${savedIds.length} ${savedIds.length === 1 ? 'item' : 'items'}`}
            onClick={() => openDrawer('saved')}
          >
            <svg viewBox="0 0 24 24">
              <path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.6 4.6 0 0 1 20.500 9C20.500 15 12 20 12 20Z" />
            </svg>
            <span
              ref={savedBadgeRef}
              className="count-badge"
              id="savedBadge"
              aria-hidden="true"
              hidden={savedIds.length === 0}
            >
              {savedIds.length}
            </span>
          </button>

          <button
            ref={bagButtonRef}
            type="button"
            id="btnBag"
            aria-label={`Bag, ${cart.totalQuantity} ${cart.totalQuantity === 1 ? 'item' : 'items'}`}
            onClick={() => openDrawer('bag')}
          >
            <svg viewBox="0 0 24 24">
              <path d="M5 8h14l1 13H4Z" />
              <path d="M9 10V6a3 3 0 0 1 6 0v4" />
            </svg>
            <span
              ref={cartBadgeRef}
              className="count-badge"
              id="cartBadge"
              aria-hidden="true"
              hidden={cart.totalQuantity === 0}
            >
              {cart.totalQuantity}
            </span>
          </button>
        </div>
      </div>

      <div className="offer-strip" aria-label="Label PJ Mittal services">
        <div className="offer-track" ref={offerTrackRef}>
          <div className="offer-set">
            <span>Private styling appointments</span>
            <span>Complimentary delivery &amp; returns</span>
          </div>
          <div className="offer-set" aria-hidden="true">
            <span>Private styling appointments</span>
            <span>Complimentary delivery &amp; returns</span>
          </div>
        </div>
      </div>
    </header>
  );
}
