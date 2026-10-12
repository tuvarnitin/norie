'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const ref = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      setGone(true);
      return;
    }
    const body = document.body;
    body.classList.add('lock');
    let done = false;
    const timers = [];

    const ctx = gsap.context(() => {
      gsap.from('#pre .wm', { opacity: 0, y: 8, duration: 0.6, ease: 'power2.out' });
      gsap.from('#pre i', { scaleX: 0, duration: 0.6, delay: 0.2, ease: 'power2.out' });
      gsap.from('#pre .lab', { opacity: 0, duration: 0.5, delay: 0.4, ease: 'power2.out' });
    });

    const intro = () =>
      gsap
        .timeline({ defaults: { ease: 'power2.out' } })
        .from('.glow', { opacity: 0, duration: 0.8 })
        .from('.hd', { opacity: 0, y: 10, duration: 0.6 }, 0.1)
        .from('.hb', { opacity: 0, scale: 0.98, duration: 0.8 }, 0.2)
        .from('#top h1 .ln>span', { yPercent: 110, duration: 0.7, stagger: 0.12 }, 0.3)
        .from('.hf', { opacity: 0, y: 10, duration: 0.6, stagger: 0.1 }, 0.5);

    const hide = () => {
      if (done) return;
      done = true;
      body.classList.remove('lock');
      ctx.add(() => {
        intro();
        gsap.to(ref.current, { opacity: 0, duration: 0.5, ease: 'power2.inOut', onComplete: () => setGone(true) });
      });
    };

    // Fast, crisp entrance: ~700ms preloader duration
    timers.push(setTimeout(hide, 700));

    return () => {
      timers.forEach(clearTimeout);
      ctx.revert();
      body.classList.remove('lock');
    };
  }, []);

  if (gone) return null;
  return (
    <div id="pre" ref={ref} aria-hidden="true">
      <span className="wm">NOIRÉ</span>
      <i></i>
      <span className="lab">Maison de parfum</span>
    </div>
  );
}
