'use client';

import dynamic from 'next/dynamic';
import { findProduct } from '@/lib/data';
import CompositionLink from './CompositionLink';

const CompositionModel = dynamic(() => import("./CompositionModel"), {
	ssr: false,
	loading: () => (
		<div
			className="composition-model-placeholder"
			aria-hidden="true"
		/>
	),
});

export default function Composition() {
  const santal = findProduct('santal');
  return (
    <section className="comp" aria-label="The composition" id="comp">
      <div className="cb" id="compB">
        <CompositionModel />
      </div>
      <div className="cs">
        <div>
          <p className="lab">01 / The composition</p>
          <h3>Smoked amber glass, a matte black cap.</h3>
          <p>Composition 01 — Santal Noir. Woods, amber, skin. Eau de parfum.</p>
        </div>
        <div>
          <p className="lab">02 / Cap &amp; neck</p>
          <h3>Weight you can feel before you open it.</h3>
          <p>A quiet black cap on a thick glass shoulder: the first thing the hand meets.</p>
        </div>
        <div>
          <p className="lab">03 / Cap &amp; neck</p>
          <h3>Weight you can feel before you open it.</h3>
          <p>A quiet black cap on a thick glass shoulder: the first thing the hand meets.</p>
        </div>
        <div>
          <p className="lab">04 / Glass &amp; liquid</p>
          <h3>Warmth, held in silence.</h3>
          <p>Top: bergamot, cardamom. Heart: sandalwood, iris. Base: amber, soft leather, musk.</p>
          <p><CompositionLink /></p>
        </div>
      </div>
    </section>
  );
}
