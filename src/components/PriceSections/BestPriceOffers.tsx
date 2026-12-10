import { Link } from 'react-router-dom';
import { BEST_PRICE_OFFERS } from '../../data/demoCollections';

export default function BestPriceOffers() {
  return (
    <section className="sec price-edit" id="price-edit" aria-label="Best price offers">
      <div className="wrap" data-stagger-group>
        <div className="col-head price-edit-head">
          <h2 className="sec-title reveal">BEST PRICE OFFERS</h2>
        </div>
        <div className="price-edit-grid">
          {BEST_PRICE_OFFERS.map((offer) => (
            <Link key={offer.className} className={offer.className} to="/" aria-label={offer.label}>
              <img src={offer.image} alt={offer.alt} loading="lazy" decoding="async" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
