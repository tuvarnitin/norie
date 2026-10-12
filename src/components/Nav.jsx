'use client';

import { useEffect, useRef, useState } from 'react';
import { useShop } from '@/context/ShopContext';

const LINKS = [
  ['#collection', 'Fragrances'],
  ['#discover', 'Discover your scent'],
  ['#philosophy', 'Our philosophy'],
  ['#news', 'Journal'],
];

export default function Nav() {
  const { count, openCart } = useShop();
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('lock');
    menu.current?.querySelector('a')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current?.focus();
      }
    };
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      document.body.classList.remove('lock');
    };
  }, [open]);

  return (
    <>
      <header id="nav">
        <a href="#top" className="wm" aria-label="NOIRÉ home">NOIRÉ</a>
        <nav aria-label="Primary">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <div className="r">
          <button id="bagBtn" aria-label="Open shopping bag" onClick={openCart}>
            Bag (<span id="cnt">{count}</span>)
          </button>
          <button
            id="mbtn"
            ref={btn}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <div id="menu" ref={menu} hidden={!open} onClick={(e) => e.target.closest('a') && setOpen(false)}>
        {LINKS.map(([href, label]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </div>
    </>
  );
}
