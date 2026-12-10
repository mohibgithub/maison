import { Link } from 'react-router-dom';
import { PRICE_LOVE_ITEMS } from '../../data/demoCollections';

export default function PricesYouLove() {
  return (
    <section className="sec price-love" id="price-love" aria-label="Prices you'll love">
      <div className="wrap" data-stagger-group>
        <div className="col-head price-love-head">
          <h2 className="sec-title reveal">PRICES YOU&rsquo;LL LOVE</h2>
        </div>
        <div className="price-love-grid">
          {PRICE_LOVE_ITEMS.map((item) => (
            <Link key={item.label} to="/" aria-label={item.label}>
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
