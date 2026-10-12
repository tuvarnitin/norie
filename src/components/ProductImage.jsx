import Image from 'next/image';

/** Bottle image used everywhere except the hero (which is the 3D model). */
export default function ProductImage({ product, className = 'bt', alt }) {
  return (
    <Image
      className={className}
      src={product.image}
      alt={alt ?? `${product.name} bottle`}
      width={500}
      height={500}
      style={{ objectFit: 'contain' }}
    />
  );
}
