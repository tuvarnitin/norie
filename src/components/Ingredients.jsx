import Image from 'next/image';
import { INGREDIENTS } from '@/lib/data';

export default function Ingredients() {
  return (
    <section className="sec light" id="ingredients">
      <div className="wrap">
        <p className="lab" data-rv>Ingredients &amp; craftsmanship</p>
        <h2 data-rv>Raw materials, composed with care.</h2>
        <p data-rv style={{ maxWidth: '56ch', marginTop: 18 }}>
          Colour studies of the materials behind the fictional compositions. Swatches, not photographs.
        </p>
        <div className="ing" id="ing">
          {INGREDIENTS.map((i) => (
            <div data-rv key={i.name}>
              <span className="ph">
                <Image src={i.image} alt={`${i.name} material study`} fill sizes="(max-width: 700px) 50vw, 200px" />
              </span>
              <b>{i.name}</b>
              <p className="lab">{i.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
