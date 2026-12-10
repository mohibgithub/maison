import * as React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStorefront } from '../../context/StorefrontContext';
import { storefrontProvider } from '../../services/storefront/storefront.provider';
import ProductCard from '../../components/ProductCard/ProductCard';

export default function CollectionPage() {
  const { collections } = useStorefront();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawFilter = searchParams.get('filter') ?? 'all';
  const activeFilter = collections.some((c) => c.handle === rawFilter) ? rawFilter : 'all';

  const visibleProducts = React.useMemo(
    () => storefrontProvider.getProducts(activeFilter),
    [activeFilter],
  );

  React.useEffect(() => {
    document.title = 'Runway Wardrobe | Label PJ Mittal';
  }, []);

  const applyFilter = (handle: string) => {
    if (handle === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ filter: handle }, { replace: true });
    }
  };

  return (
    <main className="catalog-main">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <Link className="lpm-back-link" to="/#collections">
          &larr; Back to runway
        </Link>
      </div>

      <div className="catalog-page-head">
        <h1>Runway Wardrobe</h1>
        <p className="catalog-result-count" id="resultCount" aria-live="polite">
          {visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      <div className="catalog-filter-wrap">
        <nav className="catalog-filter-bar" aria-label="Filter products">
          {collections.map((col) => {
            const count = storefrontProvider.getProducts(col.handle).length;
            const pressed = activeFilter === col.handle;
            return (
              <button
                key={col.id}
                className="filter-btn"
                type="button"
                data-cat={col.handle}
                aria-pressed={pressed}
                onClick={() => applyFilter(col.handle)}
              >
                <span>{col.title}</span>
                <span className="filter-count">({count})</span>
              </button>
            );
          })}
        </nav>
        <p className="filter-hint">
          Swipe to explore <span aria-hidden="true">&rarr;</span>
        </p>
      </div>

      <section className="catalog-product-grid" id="productGrid" aria-label="Runway products">
        {visibleProducts.map((product, pos) => (
          <ProductCard key={product.id} product={product} pos={pos} variant="catalog" />
        ))}
      </section>
    </main>
  );
}
