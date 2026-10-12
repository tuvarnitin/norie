'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/** Custom label cursor — only on fine pointers, off for reduced motion. */
export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const cur = ref.current;
    const ok =
      !matchMedia('(prefers-reduced-motion:reduce)').matches && matchMedia('(pointer:fine)').matches;
    if (!ok) {
      cur.style.display = 'none';
      return;
    }
    cur.style.display = 'flex';
    cur.style.justifyContent = 'center';
    cur.style.alignItems = 'center';
    let tx = -50, ty = -50, cx = tx, cy = ty;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const onOver = (e) => {
      const t = e.target instanceof Element ? e.target.closest('[data-cur]') : null;
      cur.classList.toggle('big', !!t);
      cur.textContent = t ? t.dataset.cur : '';
    };
    const tick = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cur.style.transform = `translate(${cx}px,${cy}px)`;
    };

    addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);
    gsap.ticker.add(tick);
    return () => {
      removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      gsap.ticker.remove(tick);
    };
  }, []);

  return <div id="cur" ref={ref} aria-hidden="true"></div>;
}
