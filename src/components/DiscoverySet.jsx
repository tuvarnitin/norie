'use client';

import { PRODUCTS, SET_PRICE } from '@/lib/data';
import { useShop } from '@/context/ShopContext';
import ProductImage from './ProductImage';

export default function DiscoverySet() {
  const { addToCart, openCart } = useShop();
  return (
    <section id="set" className="sec parch">
      <div className="wrap set">
        <div data-rv>
          <div className="mini" id="mini">
            {PRODUCTS.map((p) => (
              <span key={p.id} style={{ height: '100%' }}>
                <ProductImage product={p} />
              </span>
            ))}
          </div>
        </div>
        <div data-rv>
          <p className="lab">The discovery set</p>
          <h2>Four miniatures.</h2>
          <p style={{ margin: '18px 0 24px', maxWidth: '46ch' }}>
            Santal Noir, Rose Obsidienne, Figue Blanche and Minuit 01 in 8 ml travel flasks. Find yours before
            committing to a bottle.
          </p>
          <p className="lab" style={{ marginBottom: 18 }}>Set of 4 × 8 ml — ${SET_PRICE}</p>
          <div className="ctas">
            <button
              className="btn mag"
              id="addSet"
              onClick={() => {
                addToCart('set', 'set', 1);
                openCart();
              }}
            >
              Add set to bag
            </button>
            <a className="btn" href="#collection">Explore the fragrances</a>
          </div>
        </div>
      </div>
    </section>
  );
}
