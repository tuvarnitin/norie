/**
 * ASSET MAP — every image on the site is referenced from here.
 * Replace the files in /public (keeping the same path), or change the path
 * below (e.g. '/images/products/santal-noir.webp'). Nothing else needs editing.
 */
export const IMAGES = {
	// Transparent / studio dark backdrop of each bottle, matching exact rectangular shape & textured cap
	products: {
		santal: "/images/products/santal-noir.webp",
		rose: "/images/products/rose-obsidienne.webp",
		figue: "/images/products/figue-blanche.webp",
		minuit: "/images/products/minuit.webp",
	},
	// Philosophy section image, 4:3 luxury editorial still life
	philosophy: "/images/philosophy.webp",
	// Ingredient studies, 3:4 portrait luxury raw materials
	ingredients: {
		sandalwood: "/images/ingredients/sandalwood.webp",
		iris: "/images/ingredients/iris.webp",
		rose: "/images/ingredients/rose-absolute.webp",
		fig: "/images/ingredients/fig-leaf.webp",
		vetiver: "/images/ingredients/vetiver.webp",
		amber: "/images/ingredients/amber-resin.webp",
	},
};

/**
 * HERO 3D MODEL — place your file at /public/models/hero.glb
 * If the file is missing, a procedural stand-in bottle is shown.
 */
export const HERO_MODEL = {
	url: "/models/hero.glb",
	height: 2.6, // model is scaled so its height equals this (scene units)
	autoRotate: true, // slow turntable spin (disabled for reduced-motion users)
	spinSpeed: 0.35, // radians / second
	pointerRotation: 0.8, // how far the model turns toward the cursor (radians)
	pointerTilt: 0.25, // vertical tilt toward the cursor (radians)
	cameraZ: 6.5,
	cameraFov: 30,
	contactShadow: true,
	maxDpr: 1.5, // pixel-ratio cap for the WebGL canvases (was 2). Lower = faster on retina/phones
};
