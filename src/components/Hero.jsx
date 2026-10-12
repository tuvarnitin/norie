'use client';

import dynamic from 'next/dynamic';
import { useShop } from '@/context/ShopContext';

// three.js only runs in the browser
const HeroModel = dynamic(() => import('./HeroModel'), { ssr: false, loading: () => null });

export default function Hero() {
  const { openProduct } = useShop();
  return (
    <section id="top" aria-labelledby="h1">
      {/* <div className="glow"></div> */}
      <div>
        <p className="lab hd">Noiré Parfums — Maison de parfum</p>
        <h1 id="h1">
          <span className="ln"><span>SCENT IS A FORM</span></span>
          <span className="ln"><span>OF MEMORY.</span></span>
        </h1>
        <p className="cp hf">Discover compositions that linger long after the moment has passed.</p>
        <div className="ctas hf">
          <a className="btn mag" href="#collection" data-cur="DISCOVER">Discover the collection</a>
          <a
            className="btn mag"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              openProduct('santal');
            }}
          >
            Explore Santal Noir
          </a>
        </div>
      </div>
      <div className="hb" id="heroB" role="img" aria-label="Interactive 3D model of the Santal Noir bottle">
        <HeroModel />
      </div>
      <span className="lab cue hf">Scroll</span>
    </section>
  );
}
