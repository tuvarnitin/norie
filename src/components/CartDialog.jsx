'use client';

import { useEffect, useRef } from 'react';
import { itemPrice, useShop } from '@/context/ShopContext';
import { findProduct } from '@/lib/data';
import ProductImage from './ProductImage';

export default function CartDialog() {
  const { cart, total, cartOpen, closeCart, changeQty, removeItem } = useShop();
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (cartOpen && !d.open) d.showModal();
    else if (!cartOpen && d.open) d.close();
  }, [cartOpen]);

  return (
    <dialog
      id="cart"
      ref={ref}
      aria-label="Shopping bag"
      onClose={closeCart}
      onClick={(e) => e.target === e.currentTarget && closeCart()}
    >
      <div className="in">
        <button className="x" onClick={closeCart} aria-label="Close bag">×</button>
        <h2 style={{ fontSize: '2rem' }}>Your bag</h2>
        <div id="cb" style={{ flex: 1 }}>
          {cart.length ? (
            <>
              {cart.map((i, x) => {
                const isSet = i.id === 'set';
                const p = isSet ? { ...findProduct('santal'), name: 'DISCOVERY SET' } : findProduct(i.id);
                return (
                  <div className="ci" key={`${i.id}-${i.size}`}>
                    <span><ProductImage product={p} /></span>
                    <div>
                      <b>{p.name}</b><br />
                      <span className="lab">{isSet ? '4 × 8 ml' : i.size} · ${itemPrice(i)}</span><br />
                      <span className="q">
                        <button aria-label="Decrease quantity" onClick={() => changeQty(x, -1)}>−</button>
                        <span>{i.qty}</span>
                        <button aria-label="Increase quantity" onClick={() => changeQty(x, 1)}>+</button>
                      </span>
                    </div>
                    <button className="rm" onClick={() => removeItem(x)}>Remove</button>
                  </div>
                );
              })}
              <p style={{ marginTop: 20 }} className="lab">Subtotal — ${total}</p>
              <button className="btn" disabled style={{ marginTop: 14, width: '100%' }}>Checkout unavailable</button>
              <p style={{ marginTop: 12, fontSize: '.85rem', color: 'var(--taupe)' }}>
                Prototype: this bag lives in your browser only. No order or payment can be placed.
              </p>
            </>
          ) : (
            <>
              <p>Your bag is empty.</p>
              <p style={{ marginTop: 10 }}>
                <a className="btn" href="#collection" onClick={closeCart}>Explore the fragrances</a>
              </p>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
