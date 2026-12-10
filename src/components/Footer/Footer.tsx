import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useStorefront } from '../../context/StorefrontContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function Footer() {
  const { setActiveFilter, openDrawer, openModal } = useStorefront();
  const location = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    filter?: string,
  ) => {
    e.preventDefault();
    if (filter) setActiveFilter(filter);
    const behavior = reducedMotion ? 'auto' : 'smooth';
    if (location.pathname === '/' || location.pathname === '/index.html') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <footer className="site-footer" data-stagger-group>
      <div className="wrap">
        <div className="ft-main">
          <div className="ft-manifesto reveal">
            <p className="ft-statement">
              A study in softness and strength, designed in Paris and Milan for a composed wardrobe.
            </p>
            <div className="ft-hours">
              <div className="ft-hour-item">
                <span>Paris</span>
                <b>10:00 &ndash; 19:00</b>
              </div>
              <div className="ft-hour-item">
                <span>Milan</span>
                <b>10:30 &ndash; 19:30</b>
              </div>
              <div className="ft-hour-item">
                <span>Tokyo</span>
                <b>11:00 &ndash; 20:00</b>
              </div>
            </div>
          </div>

          <div className="ft-cols">
            <div className="ft-col reveal">
              <h4>01 / Navigation</h4>
              <ul>
                <li>
                  <a href="/#runway" onClick={(e) => handleAnchor(e, 'runway')}>
                    Runway
                  </a>
                </li>
                <li>
                  <a href="/#price-edit" onClick={(e) => handleAnchor(e, 'price-edit')}>
                    Best Price Offers
                  </a>
                </li>
                <li>
                  <a href="/#lookbook" onClick={(e) => handleAnchor(e, 'lookbook')}>
                    Lookbook
                  </a>
                </li>
                <li>
                  <a href="/#collections" onClick={(e) => handleAnchor(e, 'collections')}>
                    Shop
                  </a>
                </li>
              </ul>
            </div>

            <div className="ft-col reveal">
              <h4>02 / Departments</h4>
              <ul>
                <li>
                  <a
                    href="/#collections"
                    data-filter="all"
                    onClick={(e) => handleAnchor(e, 'collections', 'all')}
                  >
                    Collections
                  </a>
                </li>
                <li>
                  <a
                    href="/#collections"
                    data-filter="clothing"
                    onClick={(e) => handleAnchor(e, 'collections', 'clothing')}
                  >
                    Clothing
                  </a>
                </li>
              </ul>
            </div>

            <div className="ft-col reveal">
              <h4>03 / Client Care</h4>
              <ul>
                <li>
                  <button type="button" id="ftBag" onClick={() => openDrawer('bag')}>
                    Shopping Bag
                  </button>
                </li>
                <li>
                  <button type="button" id="ftSaved" onClick={() => openDrawer('saved')}>
                    Saved Pieces
                  </button>
                </li>
                <li>
                  <button type="button" id="ftSearch" onClick={() => openModal('search')}>
                    Search Archive
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="ft-monument reveal">
          <div className="ft-wordmark">Label PJ Mittal</div>
          <a
            className="ft-top-btn"
            href="/#runway"
            onClick={(e) => handleAnchor(e, 'runway')}
          >
            Back to Runway &uarr;
          </a>
        </div>

        <div className="ft-bottom reveal">
          <span>&copy; 2027 Label PJ Mittal</span>
          <span>Label PJ Mittal &middot; Paris &middot; Milan &middot; Tokyo</span>
        </div>
      </div>
    </footer>
  );
}
