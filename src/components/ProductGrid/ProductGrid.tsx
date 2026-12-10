import * as React from 'react';
import { Link } from 'react-router-dom';
import { useStorefront } from '../../context/StorefrontContext';
import { storefrontProvider } from '../../services/storefront/storefront.provider';
import ProductCard from '../ProductCard/ProductCard';

export default function ProductGrid() {
  const { collections, activeFilter, setActiveFilter } = useStorefront();
  const [hasFiltered, setHasFiltered] = React.useState(false);

  const visibleProducts = React.useMemo(() => {
    const filtered = storefrontProvider.getProducts(activeFilter);
    const list = filtered.slice(0, 8);
    if (activeFilter === 'all' && filtered.length > 0) {
      while (list.length < 8) {
        list.push(filtered[list.length % filtered.length]);
      }
    }
    return list;
  }, [activeFilter]);

  const seeMoreTo =
    activeFilter === 'all'
      ? '/products'
      : `/products?filter=${encodeURIComponent(activeFilter)}`;

  return (
    <section className="sec wardrobe-section" id="collections" data-stagger-group>
      <div className="wrap">
        <div className="col-head wardrobe-head">
          <h2 className="sec-title reveal">Runway Wardrobe</h2>
          <div className="filter-wrap reveal">
            <div className="filter-bar" role="group" aria-label="Collection filter">
              {collections.map((col) => {
                const count = storefrontProvider.getProducts(col.handle).length;
                const pressed = activeFilter === col.handle;
                return (
                  <button
                    key={col.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={pressed}
                    data-cat={col.handle}
                    onClick={() => {
                      setHasFiltered(true);
                      setActiveFilter(col.handle);
                    }}
                  >
                    <span>{col.title}</span>
                    <span className="filter-count">({count})</span>
                  </button>
                );
              })}
            </div>
            <p className="filter-hint">
              Swipe to explore <span aria-hidden="true">&rarr;</span>
            </p>
          </div>
        </div>

        <div className="shop-grid" id="shopGrid">
          {visibleProducts.map((product, pos) => (
            <ProductCard
              key={`${activeFilter}-${product.id}-${pos}`}
              product={product}
              pos={pos}
              variant="wardrobe"
              animateImmediate={hasFiltered}
            />
          ))}
        </div>

        <div className="wardrobe-more">
          <Link id="seeMoreProducts" to={seeMoreTo}>
            <span>See More</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
