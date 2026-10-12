import Image from 'next/image';
import { IMAGES } from '@/lib/assets';

export default function Philosophy() {
  return (
    <section id="philosophy" className="sec light">
      <div className="wrap">
        <p className="lab" data-rv>Our philosophy</p>
        <h2 data-rv>NOT MADE TO BE NOTICED. MADE TO BE REMEMBERED.</h2>
        <div className="cols">
          <p data-rv style={{ maxWidth: '44ch', fontSize: '1.1rem' }}>
            Every composition begins with a memory: a place, a gesture, a passing light. We translate these
            fragments into fragrances that become personal over time.
          </p>
          <div className="sw" data-rv>
            <Image
              src={IMAGES.philosophy}
              alt="Material study: warm wood grading into shadow"
              fill
              sizes="(max-width: 820px) 100vw, 560px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
