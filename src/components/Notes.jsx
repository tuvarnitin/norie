'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { LAYER_DESC, PRODUCTS, findProduct } from '@/lib/data';
import ProductImage from './ProductImage';

export default function Notes() {
  const [id, setId] = useState('santal');
  const p = findProduct(id);
  const layers = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.lay', { opacity: 0, y: 18, duration: 0.7, stagger: 0.14, ease: 'power2.out' });
    }, layers);
    return () => ctx.revert();
  }, [id]);

  return (
    <section id="notes" className="sec char">
      <div className="wrap">
        <p className="lab" data-rv>Layered notes</p>
        <h2 data-rv>Top, heart, base.</h2>
        <div className="tabs" id="tabs" role="group" aria-label="Choose fragrance">
          {PRODUCTS.map((x) => (
            <button key={x.id} aria-pressed={x.id === id} onClick={() => setId(x.id)}>
              {x.name}
            </button>
          ))}
        </div>
        <div className="nt">
          <div id="nB"><ProductImage product={p} /></div>
          <div id="nL" ref={layers}>
            {['top', 'heart', 'base'].map((k) => (
              <div className="lay" key={k} style={{ '--c': p.accent }}>
                <span className="lab">{k} notes</span>
                <div>
                  <h3>{p[k].join(' · ')}</h3>
                  <p>{LAYER_DESC[k]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
