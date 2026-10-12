"use client";

import { Component, Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
	ContactShadows,
	Environment,
	Lightformer,
	RoundedBox,
	useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { HERO_MODEL } from "@/lib/assets";
import { useInView } from "@/lib/useInView";

// Start downloading/parsing the GLB as soon as this chunk loads (shared cache with CompositionModel)
useGLTF.preload(HERO_MODEL.url);

/* ---------- your GLB, auto-centred and scaled to HERO_MODEL.height ---------- */
function Model({ url }) {
	const { scene } = useGLTF(url);
	const fitted = useMemo(() => {
		const clone = scene.clone(true);
		const box = new THREE.Box3().setFromObject(clone);
		const size = box.getSize(new THREE.Vector3());
		const center = box.getCenter(new THREE.Vector3());
		clone.position.sub(center);
		const group = new THREE.Group();
		group.add(clone);
		group.scale.setScalar(HERO_MODEL.height / (size.y || 1));
		return group;
	}, [scene]);
	return <primitive object={fitted} />;
}

/* ---------- stand-in matching the user's rectangular flacon & textured cap ---------- */
function StandInBottle() {
	return (
		<group scale={0.92}>
			<group position={[0, -0.15, 0]}>
				{/* Main heavy smoked glass body with beveled edges */}
				<RoundedBox
					args={[1.36, 1.76, 0.88]}
					radius={0.09}
					smoothness={4}
					position={[0, 0, 0]}
				>
					<meshPhysicalMaterial
						color="#2a160a"
						emissive="#1a0c04"
						roughness={0.08}
						metalness={0.05}
						transmission={0.4}
						thickness={1.2}
						clearcoat={1}
						clearcoatRoughness={0.04}
					/>
				</RoundedBox>
				{/* Amber liquid core */}
				<RoundedBox
					args={[1.18, 1.48, 0.72]}
					radius={0.06}
					smoothness={4}
					position={[0, -0.04, 0]}
				>
					<meshPhysicalMaterial
						color="#94521e"
						roughness={0.12}
						metalness={0.05}
						transmission={0.6}
						thickness={0.8}
					/>
				</RoundedBox>
				{/* Front label with gold text aesthetic */}
				<mesh position={[0, 0.05, 0.448]}>
					<planeGeometry args={[0.9, 0.88]} />
					<meshStandardMaterial
						color="#0c0b0a"
						roughness={0.6}
						metalness={0.3}
					/>
				</mesh>
				{/* Gold collar */}
				<mesh position={[0, 0.96, 0]}>
					<cylinderGeometry args={[0.22, 0.22, 0.16, 32]} />
					<meshStandardMaterial
						color="#c29b53"
						roughness={0.25}
						metalness={0.85}
					/>
				</mesh>
				{/* Textured obsidian cylindrical cap */}
				<mesh position={[0, 1.28, 0]}>
					<cylinderGeometry args={[0.34, 0.34, 0.5, 32]} />
					<meshStandardMaterial
						color="#141414"
						roughness={0.7}
						metalness={0.2}
					/>
				</mesh>
			</group>
		</group>
	);
}

/* ---------- turntable + cursor-follow rig ---------- */
function Rig({ children }) {
	const group = useRef(null);
	const pointer = useRef({ x: 0, y: 0 });
	const spin = useRef(0); // accumulated angle, so pausing/resuming the canvas never makes the model jump
	const reduce = useMemo(
		() => matchMedia("(prefers-reduced-motion:reduce)").matches,
		[],
	);

	useEffect(() => {
		const onMove = (e) => {
			pointer.current.x = e.clientX / innerWidth - 0.5;
			pointer.current.y = e.clientY / innerHeight - 0.5;
		};
		addEventListener("pointermove", onMove, { passive: true });
		return () => removeEventListener("pointermove", onMove);
	}, []);

	useFrame((state, delta) => {
		const g = group.current;
		if (!g) return;
		const dt = Math.min(delta, 0.05);
		if (!reduce && HERO_MODEL.autoRotate)
			spin.current += dt * HERO_MODEL.spinSpeed;
		const ry = spin.current + pointer.current.x * HERO_MODEL.pointerRotation;
		const rx = pointer.current.y * HERO_MODEL.pointerTilt;
		g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ry, 3, dt);
		g.rotation.x = THREE.MathUtils.damp(g.rotation.x, rx, 3, dt);
	});

	return <group ref={group}>{children}</group>;
}

/* ---------- fall back to the stand-in if the GLB fails to load ---------- */
class Boundary extends Component {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	componentDidCatch(err) {
		console.warn("[HeroModel] Could not load", HERO_MODEL.url, err);
	}
	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}

export default function HeroModel() {
	// Render only while the hero is on screen (small margin so it is already moving when it re-enters)
	const [ref, inView] = useInView({ rootMargin: "200px 0px", initial: true });

	return (
		<div
			ref={ref}
			style={{ width: "100%", height: "100%" }}
		>
			<Canvas
				frameloop={inView ? "always" : "never"}
				dpr={[1, HERO_MODEL.maxDpr]}
				camera={{
					position: [0, 0, HERO_MODEL.cameraZ],
					fov: HERO_MODEL.cameraFov,
				}}
				gl={{
					alpha: true,
					antialias: true,
					powerPreference: "high-performance",
					toneMapping: THREE.ACESFilmicToneMapping,
				}}
			>
				<ambientLight intensity={2.35} />
				<directionalLight
					position={[3, 4, 5]}
					intensity={1.4}
					color="#F1EBDD"
				/>
				<directionalLight
					position={[-4, 1, -3]}
					intensity={0.8}
					color="#A78B5A"
				/>

				{/* Local studio lighting — no external HDR download needed */}
				<Environment resolution={256}>
					<Lightformer
						form="rect"
						intensity={2.2}
						position={[0, 5, -4]}
						scale={[12, 6, 1]}
					/>
					<Lightformer
						form="rect"
						intensity={1.6}
						position={[-5, 1, 2]}
						scale={[2, 8, 1]}
						color="#F1EBDD"
					/>
					<Lightformer
						form="rect"
						intensity={1.2}
						position={[5, 0, 2]}
						scale={[2, 8, 1]}
						color="#A78B5A"
					/>
					<Lightformer
						form="ring"
						intensity={1.5}
						position={[0, 0, 6]}
						scale={4}
					/>
				</Environment>

				<Rig>
					{/* No HEAD pre-check: if the GLB is missing/broken the Boundary swaps in the stand-in. */}
					<Boundary fallback={<StandInBottle />}>
						<Suspense fallback={null}>
							<Model url={HERO_MODEL.url} />
						</Suspense>
					</Boundary>
				</Rig>

				{HERO_MODEL.contactShadow && (
					<ContactShadows
						position={[0, -HERO_MODEL.height / 2 - 0.05, 0]}
						opacity={0.45}
						scale={6}
						blur={2.6}
						far={2}
						resolution={256}
					/>
				)}
			</Canvas>
		</div>
	);
}
