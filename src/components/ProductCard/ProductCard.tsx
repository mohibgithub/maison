import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStorefront } from '../../context/StorefrontContext';
import type { Product } from '../../services/storefront/storefront.types';

type ProductCardProps = {
  product: Product;
  pos: number;
  variant?: 'wardrobe' | 'catalog';
  animateImmediate?: boolean;
};

export default function ProductCard({
  product,
  pos,
  variant = 'wardrobe',
  animateImmediate = false,
}: ProductCardProps) {
  const { addToCart, toggleSaved, isSaved } = useStorefront();
  const navigate = useNavigate();
  const saved = isSaved(product.legacyIndex);

  if (variant === 'catalog') {
    return (
      <article
        className="catalog-product-card"
        data-filter={product.collectionHandle}
        onClick={() => navigate(`/product?id=${product.legacyIndex}`)}
      >
        <div className="catalog-product-image">
          <img
            src={product.featuredImage}
            alt={product.title}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="catalog-product-info">
          <div>
            <h2 className="catalog-product-name">{product.title}</h2>
            <p className="catalog-product-price">{product.price.formatted}</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`shop-card reveal${animateImmediate ? ' in' : ''}${pos % 2 ? ' tint' : ''}`}
      data-idx={product.legacyIndex}
      style={{
        ['--stagger' as string]: `${(pos % 4) * 65 + Math.floor(pos / 4) * 45}ms`,
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        navigate(`/product?id=${product.legacyIndex}`);
      }}
    >
      <button
        type="button"
        className="fav"
        aria-pressed={saved}
        aria-label={`Save ${product.title}`}
        data-idx={product.legacyIndex}
        onClick={() => toggleSaved(product.legacyIndex)}
      >
        <svg viewBox="0 0 24 24">
          <path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.600 4.600 0 0 1 20.500 9C20.500 15 12 20 12 20Z" />
        </svg>
      </button>

      <div className="shop-shot">
        <img
          src={product.featuredImage}
          alt={product.title}
          decoding="async"
          draggable={false}
          data-pic=""
        />
      </div>

      <div className="shop-meta">
        <h3>{product.title}</h3>
        <span>{product.price.formatted}</span>
        <button
          type="button"
          className="shop-add"
          aria-label={`Add ${product.title} to bag`}
          data-idx={product.legacyIndex}
          onClick={(e) =>
            addToCart(product, {
              sourceEl: e.currentTarget,
              openBag: true,
            })
          }
        />
      </div>
    </article>
  );
}
