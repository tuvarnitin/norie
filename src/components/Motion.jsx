'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/** Smooth scrolling via Lenis, scroll reveals, composition scrub and magnetic buttons. */
export default function Motion() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const cleanups = [];

    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis smooth scrolling if not reduced motion
    let lenis = null;
    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.05,
        touchMultiplier: 1.5,
      });

      // Synchronize Lenis with GSAP ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);

      const updateTicker = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(updateTicker);
      gsap.ticker.lagSmoothing(0);

      cleanups.push(() => {
        gsap.ticker.remove(updateTicker);
      });

      // Handle anchor link clicks smoothly
      const handleAnchorClick = (e) => {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;
        const href = anchor.getAttribute('href');
        if (href && href.length > 1 && href.startsWith('#')) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -30, duration: 1.2 });
          }
        }
      };
      document.addEventListener('click', handleAnchorClick);
      cleanups.push(() => {
        document.removeEventListener('click', handleAnchorClick);
      });

      // Stop Lenis when modal/lock is active, resume when closed
      const handleDialogToggle = () => {
        const isLocked = document.body.classList.contains('lock') || document.querySelector('dialog[open]');
        if (isLocked) {
          lenis.stop();
        } else {
          lenis.start();
        }
      };
      const observer = new MutationObserver(handleDialogToggle);
      observer.observe(document.body, { attributes: true, childList: true, subtree: true });
      cleanups.push(() => {
        observer.disconnect();
      });

      window.lenis = lenis;
    }

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.utils.toArray('[data-rv]').forEach((el) =>
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        );

        // Sticky composition: background warms as you scroll
        const st = { trigger: '#comp', start: 'top top', end: 'bottom bottom', scrub: true };
        gsap.fromTo('#comp', { backgroundColor: '#10100F' }, { backgroundColor: '#2a1a10', ease: 'none', scrollTrigger: st });

        // Magnetic buttons
        if (matchMedia('(pointer:fine)').matches) {
          gsap.utils.toArray('.mag').forEach((b) => {
            const move = (e) => {
              const r = b.getBoundingClientRect();
              gsap.to(b, {
                x: (e.clientX - r.left - r.width / 2) * 0.2,
                y: (e.clientY - r.top - r.height / 2) * 0.3,
                duration: 0.4,
              });
            };
            const leave = () => gsap.to(b, { x: 0, y: 0, duration: 0.6, ease: 'power3.out' });
            b.addEventListener('pointermove', move);
            b.addEventListener('pointerleave', leave);
            cleanups.push(() => {
              b.removeEventListener('pointermove', move);
              b.removeEventListener('pointerleave', leave);
            });
          });
        }
      }
    });

    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      if (lenis) {
        lenis.destroy();
        delete window.lenis;
      }
    };
  }, []);

  return null;
}
