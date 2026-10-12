'use client';

import { useShop } from '@/context/ShopContext';

export default function CompositionLink() {
  const { openProduct } = useShop();
  return (
    <a
      className="btn"
      href="#"
      onClick={(e) => {
        e.preventDefault();
        openProduct('santal');
      }}
    >
      View Santal Noir
    </a>
  );
}
