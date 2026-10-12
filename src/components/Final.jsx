import ProductImage from './ProductImage';
import { findProduct } from '@/lib/data';

export default function Final() {
  return (
    <section id="final" className="sec">
      <div className="glow"></div>
      <div id="finB">
        <ProductImage product={findProduct('santal')} />
      </div>
      <p className="lab" data-rv style={{ position: 'relative' }}>Noiré Parfums</p>
      <h2 data-rv>SOME THINGS<br />STAY WITH YOU.</h2>
      <p data-rv>Find the fragrance that becomes part of your story.</p>
      <div className="ctas" data-rv style={{ marginTop: 28 }}>
        <a className="btn mag" href="#discover">Discover your fragrance</a>
        <a className="btn mag" href="#set">Explore the discovery set</a>
      </div>
    </section>
  );
}
