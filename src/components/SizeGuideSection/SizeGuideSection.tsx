import { SIZE_CARDS } from '../../data/demoCollections';
import { useStorefront } from '../../context/StorefrontContext';

export default function SizeGuideSection() {
  const { openModal } = useStorefront();

  return (
    <section
      className="sec size-section"
      id="shopBySizes"
      data-stagger-group
      aria-labelledby="shopBySizesTitle"
    >
      <div className="wrap">
        <div className="col-head size-head">
          <h2 className="sec-title reveal" id="shopBySizesTitle">
            SHOP BY SIZES
          </h2>
        </div>
        <div className="size-grid" aria-label="Available clothing sizes">
          {SIZE_CARDS.map((card) => (
            <figure
              key={card.label}
              className="size-card reveal-media reveal"
              role="button"
              tabIndex={0}
              aria-label={`View size guide for ${card.label}`}
              onClick={() => openModal('size-guide')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal('size-guide');
                }
              }}
            >
              <img src={card.image} alt={card.alt} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
