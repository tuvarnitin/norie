import { IMAGES } from './assets';

export const PRODUCTS = [
  {
    id: 'santal', name: 'SANTAL NOIR', fam: ['woody', 'amber', 'spicy', 'musky'],
    desc: 'Smoked sandalwood, soft leather and amber. Intimate, warm, quietly powerful.',
    line: 'WARMTH, HELD IN SILENCE.',
    top: ['Bergamot', 'Cardamom'], heart: ['Sandalwood', 'Iris'], base: ['Amber', 'Soft leather', 'Musk'],
    accent: '#8a5224', bg: 'radial-gradient(circle at 50% 75%,#3d2516,#141414 72%)', p: [185, 265],
    image: IMAGES.products.santal,
  },
  {
    id: 'rose', name: 'ROSE OBSIDIENNE', fam: ['floral', 'spicy', 'woody'],
    desc: 'A dark, modern rose with pink pepper, saffron and incense. Mysterious, with an edge.',
    line: 'AN ELEGANCE WITH AN EDGE.',
    top: ['Pink pepper', 'Blackcurrant'], heart: ['Rose absolute', 'Saffron'], base: ['Patchouli', 'Incense', 'Woods'],
    accent: '#6a2230', bg: 'radial-gradient(circle at 50% 75%,#35161c,#141414 72%)', p: [195, 280],
    image: IMAGES.products.rose,
  },
  {
    id: 'figue', name: 'FIGUE BLANCHE', fam: ['fresh', 'woody', 'musky'],
    desc: 'Fig leaf, green tea and creamy cedar on warm skin. Serene and airy.',
    line: 'THE QUIET BEAUTY OF DAYLIGHT.',
    top: ['Fig leaf', 'Bergamot'], heart: ['Fig', 'Green tea'], base: ['Cedarwood', 'Musk'],
    accent: '#bfcdb2', bg: 'radial-gradient(circle at 50% 75%,#222b24,#141414 72%)', p: [175, 250],
    image: IMAGES.products.figue,
  },
  {
    id: 'minuit', name: 'MINUIT 01', fam: ['fresh', 'spicy', 'woody', 'musky'],
    desc: 'Juniper, violet leaf and vetiver: wet pavement and dark flowers after rain.',
    line: 'AFTER THE CITY FALLS QUIET.',
    top: ['Juniper', 'Black pepper'], heart: ['Violet leaf', 'Incense'], base: ['Vetiver', 'Cedar', 'Musk'],
    accent: '#2f3841', bg: 'radial-gradient(circle at 50% 75%,#1c2533,#141414 72%)', p: [190, 270],
    image: IMAGES.products.minuit,
  },
];

export const FAMILIES = ['woody', 'amber', 'floral', 'fresh', 'spicy', 'musky'];
export const SIZES = ['50 ml', '100 ml'];
export const SET_PRICE = 78;

export const LAYER_DESC = {
  top: 'The first impression: bright and brief.',
  heart: 'The character: grounded, lasting hours.',
  base: 'The memory: what remains on skin.',
};

export const INGREDIENTS = [
  { name: 'Sandalwood', note: 'Creamy wood, Santal Noir', image: IMAGES.ingredients.sandalwood },
  { name: 'Iris', note: 'Powdery, cool, Santal Noir', image: IMAGES.ingredients.iris },
  { name: 'Rose absolute', note: 'Dark floral, Rose Obsidienne', image: IMAGES.ingredients.rose },
  { name: 'Fig leaf', note: 'Green, milky, Figue Blanche', image: IMAGES.ingredients.fig },
  { name: 'Vetiver', note: 'Earthy root, Minuit 01', image: IMAGES.ingredients.vetiver },
  { name: 'Amber resin', note: 'Warm base, Santal Noir', image: IMAGES.ingredients.amber },
];

export const findProduct = (id) => PRODUCTS.find((x) => x.id === id);
