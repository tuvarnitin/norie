'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { findProduct, SET_PRICE } from '@/lib/data';

const Ctx = createContext(null);
const KEY = 'nr-cart';


export const itemPrice = (i) =>
  i.id === 'set' ? SET_PRICE : findProduct(i.id).p[i.size === '100 ml' ? 1 : 0];

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [productId, setProductId] = useState(null);

  // Load the bag after hydration (avoids SSR/client mismatch)
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (Array.isArray(raw)) {
        setCart(raw.filter((i) => i && (i.id === 'set' || findProduct(i.id)) && i.qty > 0));
      }
    } catch (e) {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch (e) {
      /* ignore */
    }
  }, [cart, ready]);

  const addToCart = useCallback((id, size, qty) => {
    setCart((c) => {
      const hit = c.find((i) => i.id === id && i.size === size);
      return hit
        ? c.map((i) => (i === hit ? { ...i, qty: i.qty + qty } : i))
        : [...c, { id, size, qty }];
    });
  }, []);

  const changeQty = useCallback((idx, d) => {
    setCart((c) =>
      c.flatMap((i, x) => (x !== idx ? [i] : i.qty + d < 1 ? [] : [{ ...i, qty: i.qty + d }]))
    );
  }, []);

  const removeItem = useCallback((idx) => setCart((c) => c.filter((_, x) => x !== idx)), []);

  const value = useMemo(
    () => ({
      cart,
      count: cart.reduce((n, i) => n + i.qty, 0),
      total: cart.reduce((n, i) => n + itemPrice(i) * i.qty, 0),
      cartOpen,
      productId,
      addToCart,
      changeQty,
      removeItem,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      openProduct: (id) => setProductId(id),
      closeProduct: () => setProductId(null),
    }),
    [cart, cartOpen, productId, addToCart, changeQty, removeItem]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useShop = () => useContext(Ctx);
