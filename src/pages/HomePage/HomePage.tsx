import * as React from 'react';
import { useLocation } from 'react-router-dom';
import RunwayHero from '../../components/RunwayHero/RunwayHero';
import PricesYouLove from '../../components/PriceSections/PricesYouLove';
import BestPriceOffers from '../../components/PriceSections/BestPriceOffers';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import SizeGuideSection from '../../components/SizeGuideSection/SizeGuideSection';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function HomePage() {
  const revealRef = useScrollReveal([]);
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  React.useEffect(() => {
    document.title = 'Label PJ Mittal';
  }, []);

  React.useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [location.hash, reducedMotion]);

  return (
    <div ref={revealRef}>
      <RunwayHero />
      <PricesYouLove />
      <BestPriceOffers />
      <section className="tint lookbook-sec" id="lookbook" data-stagger-group>
        <ProductGrid />
        <SizeGuideSection />
      </section>
    </div>
  );
}
