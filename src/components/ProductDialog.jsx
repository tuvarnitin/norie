'use client';

import { useEffect, useRef, useState } from 'react';
import { useShop } from '@/context/ShopContext';
import { SIZES, findProduct } from '@/lib/data';
import ProductImage from './ProductImage';

const DEFAULT_MSG = 'Prototype shop: no real checkout.';

export default function ProductDialog() {
  const { productId, closeProduct, addToCart } = useShop();
  const ref = useRef(null);
  const [size, setSize] = useState(SIZES[0]);
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState(DEFAULT_MSG);
  const p = productId ? findProduct(productId) : null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p) {
      if (!d.open) {
        setSize(SIZES[0]);
        setQty(1);
        setMsg(DEFAULT_MSG);
        d.showModal();
      }
    } else if (d.open) {
      d.close();
    }
  }, [p]);

  return (
    <dialog
      id="pd"
      ref={ref}
      aria-label="Fragrance detail"
      onClose={closeProduct}
      onClick={(e) => e.target === e.currentTarget && closeProduct()}
    >
      {p && (
        <>
          <button className="x" onClick={closeProduct} aria-label="Close">×</button>
          <div className="dp">
            <div className="pv" style={{ background: p.bg }}>
              <ProductImage product={p} />
            </div>
            <div>
              <p className="lab">Eau de parfum — {p.fam.join(' / ')}</p>
              <h2 style={{ fontSize: '2.8rem', margin: '10px 0' }}>{p.name}</h2>
              <p className="lab" style={{ color: 'var(--parch)' }}>{p.line}</p>
              <p style={{ margin: '14px 0' }}>{p.desc}</p>
              <p>
                <span className="lab">Top</span> {p.top.join(', ')}<br />
                <span className="lab">Heart</span> {p.heart.join(', ')}<br />
                <span className="lab">Base</span> {p.base.join(', ')}
              </p>
              <fieldset className="opt">
                <legend className="lab" style={{ marginBottom: 8 }}>Size</legend>
                {SIZES.map((s, i) => (
                  <label key={s}>
                    <input type="radio" name="sz" value={s} checked={size === s} onChange={() => setSize(s)} />
                    {s} — ${p.p[i]}
                  </label>
                ))}
              </fieldset>
              <div className="pm">
                <span className="q">
                  <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                  <span aria-live="polite">{qty}</span>
                  <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
                </span>
                <button
                  className="btn"
                  onClick={() => {
                    addToCart(p.id, size, qty);
                    setMsg(`Added ${qty} × ${p.name} (${size}) to your bag.`);
                  }}
                >
                  Add to bag
                </button>
              </div>
              <p className="msg" role="status" style={{ fontSize: '.85rem', color: 'var(--taupe)' }}>{msg}</p>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
