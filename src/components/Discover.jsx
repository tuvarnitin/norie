'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { FAMILIES, PRODUCTS } from '@/lib/data';
import { useShop } from '@/context/ShopContext';
import ProductImage from './ProductImage';

export default function Discover() {
  const { openProduct } = useShop();
  const [sel, setSel] = useState([]);
  const res = useRef(null);
  const first = useRef(true);

  const list = useMemo(
    () =>
      PRODUCTS.map((p) => ({ p, m: p.fam.filter((f) => sel.includes(f)) }))
        .filter((x) => !sel.length || x.m.length)
        .sort((a, b) => b.m.length - a.m.length),
    [sel]
  );

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.rr', { opacity: 0, y: 18, duration: 0.6, stagger: 0.1, ease: 'power2.out' });
    }, res);
    return () => ctx.revert();
  }, [sel]);

  const toggle = (f) => setSel((s) => (s.includes(f) ? s.filter((x) => x !== f) : [...s, f]));

  return (
    <section id="discover" className="sec amb">
      <div className="wrap">
        <p className="lab" data-rv>Discover your scent</p>
        <h2 data-rv>Begin with a feeling.</h2>
        <p data-rv style={{ maxWidth: '56ch', marginTop: 16 }}>
          Choose one or more families. This is a simple rule-based filter: a fragrance appears if any selected
          family is in its metadata, ranked by how many match.
        </p>
        <div className="chips" id="chips" role="group" aria-label="Fragrance families">
          {FAMILIES.map((f) => (
            <button key={f} className="chip" aria-pressed={sel.includes(f)} onClick={() => toggle(f)}>
              {f}
            </button>
          ))}
        </div>
        <button className="btn" id="reset" onClick={() => setSel([])}>Reset selection</button>
        <div className="res" id="res" ref={res} aria-live="polite">
          {list.length ? (
            list.map(({ p, m }) => (
              <div className="rr" key={p.id}>
                <span><ProductImage product={p} /></span>
                <div>
                  <h3>{p.name}</h3>
                  <p>
                    {m.length
                      ? `Matches ${m.join(' + ')}. Built on ${p.base.join(', ').toLowerCase()}.`
                      : p.desc}
                  </p>
                </div>
                <button className="btn" onClick={() => openProduct(p.id)}>View</button>
              </div>
            ))
          ) : (
            <p style={{ padding: '20px 0' }}>No fragrance matches this combination. Try removing a family.</p>
          )}
        </div>
      </div>
    </section>
  );
}
