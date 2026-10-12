"use client";

import {
	Component,
	Suspense,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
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

/* Auto-centred GLB scaled to fit */
function Model({ url }) {
	const { scene } = useGLTF(url);
	const fitted = useMemo(() => {
		const clone = scene.clone(true);
		const box = new THREE.Box3().setFromObject(clone);
		const size = box.getSize(new THREE.Vector3());
		const center = box.getCenter(new THREE.Vector3());
		clone.position.sub(center);
		clone.rotation.y = -Math.PI / 3;
		const group = new THREE.Group();
		group.add(clone);
		group.scale.setScalar(HERO_MODEL.height / (size.y || 1));
		return group;
	}, [scene]);
	return <primitive object={fitted} />;
}

/* Stand-in bottle matching the rectangular flacon and textured cap */
function StandInBottle() {
	return (
		<group scale={0.92}>
			<group position={[0, -0.15, 0]}>
				{/* Main heavy smoked glass body */}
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

/* Scroll & Pointer Rig: smoothly rotates and shifts angles as user scrolls through Section 3 */
function CompositionRig({ children }) {
	const group = useRef(null);
	const pointer = useRef({ x: 0, y: 0 });
	const scrollProgress = useRef(0);

	useEffect(() => {
		const compEl = document.getElementById("comp");
		let top = 0;
		let total = 0;

		const update = () => {
			if (total > 0)
				scrollProgress.current = Math.max(
					0,
					Math.min(1, (window.scrollY - top) / total),
				);
		};
		// Layout is measured only when the page size changes — NOT on every scroll event
		// (getBoundingClientRect/offsetHeight inside a scroll handler forces a synchronous layout).
		const measure = () => {
			if (!compEl) return;
			top = compEl.getBoundingClientRect().top + window.scrollY;
			total = compEl.offsetHeight - window.innerHeight;
			update();
		};
		const onMove = (e) => {
			pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
			pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
		};

		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(document.documentElement);
		window.addEventListener("resize", measure);
		window.addEventListener("pointermove", onMove, { passive: true });
		// Lenis scrolls the real window, so the native scroll event is enough (the extra lenis listener was a duplicate)
		window.addEventListener("scroll", update, { passive: true });

		return () => {
			ro.disconnect();
			window.removeEventListener("resize", measure);
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("scroll", update);
		};
	}, []);

	useFrame((state, dt) => {
		const g = group.current;
		if (!g) return;

		const p = scrollProgress.current;

		// Step 1 (0 to 0.25): Front angle
		// Step 2 (0.25 to 0.5): Turn to reveal the side
		// Step 3 (0.5 to 0.75): Tilt up to highlight textured cap & shoulders
		// Step 4 (0.75 to 1.0): Turn back to showcase glowing glass body

		let targetYRotation;
		let targetXRotation;
		let targetYPos;
		let targetZPos;

		if (p < 0.25) {
			// Step 1: Front view
			targetYRotation = -0.3;
			targetXRotation = 0.05;
			targetYPos = 0;
			targetZPos = 0;
		} else if (p < 0.5) {
			// Step 2: Side reveal
			targetYRotation = 0.1;
			targetXRotation = 0.15;
			targetYPos = 0;
			targetZPos = 0;
		} else if (p < 0.75) {
			// Step 3: Highlight cap and shoulders
			targetYRotation = 0.4;
			targetXRotation = 0.45;
			targetYPos = -0.52;
			targetZPos = 1.52;
		} else {
			// Step 4: Showcase glowing glass body
			targetYRotation = 0.6;
			targetXRotation = 0.05;
			targetYPos = 0;
			targetZPos = 0;
		}

		// Add pointer interaction
		targetYRotation += pointer.current.x * 0.25;
		targetXRotation += pointer.current.y * 0.12;

		// Smooth transitions
		g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetYRotation, 3, dt);
		g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetXRotation, 3, dt);
		g.position.y = THREE.MathUtils.damp(g.position.y, targetYPos, 3, dt);
		g.position.z = THREE.MathUtils.damp(g.position.z, targetZPos, 3, dt);
	});

	return <group ref={group}>{children}</group>;
}

class Boundary extends Component {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	componentDidCatch(err) {
		console.warn("[CompositionModel] GLB fallback:", err);
	}
	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}

export default function CompositionModel() {
	// Mount the canvas only when the section is within ~1 screen of the viewport (so a second WebGL
	// context + GPU upload isn't created on page load), and pause rendering whenever it's off-screen.
	const [ref, inView] = useInView({ rootMargin: "100% 0px" });
	const [mounted, setMounted] = useState(false);
	useEffect(() => {
		if (inView) setMounted(true);
	}, [inView]);

	return (
		<div
			ref={ref}
			style={{ width: "100%", height: "100%" }}
		>
			{mounted && (
				<Canvas
					alpha={true}
					frameloop={inView ? "always" : "never"}
					dpr={[1, HERO_MODEL.maxDpr]}
					camera={{ position: [0, 0, 5.8], fov: 32 }}
					gl={{
						alpha: true,
						antialias: true,
						powerPreference: "high-performance",
						toneMapping: THREE.ACESFilmicToneMapping,
					}}
					style={{ width: "100%", height: "100%", display: "block" }}
				>
					<ambientLight intensity={2.4} />
					<directionalLight
						position={[2, 3, 5]}
						intensity={2.2}
						color="#F1EBDD"
					/>
					<directionalLight
						position={[-3, 1, 2]}
						intensity={1.6}
						color="#A78B5A"
					/>
					<directionalLight
						position={[0, -1, -3]}
						intensity={2.0}
						color="#D4A359"
					/>

					<Environment resolution={256}>
						<Lightformer
							form="rect"
							intensity={2.5}
							position={[0, 4, -3]}
							scale={[10, 5, 1]}
							color="#F1EBDD"
						/>
						<Lightformer
							form="rect"
							intensity={2.0}
							position={[-4, 2, 2]}
							scale={[2, 8, 1]}
							color="#E4DAC8"
						/>
						<Lightformer
							form="rect"
							intensity={1.8}
							position={[4, 1, 2]}
							scale={[2, 8, 1]}
							color="#A78B5A"
						/>
						<Lightformer
							form="ring"
							intensity={2.0}
							position={[0, 0, 5]}
							scale={4}
						/>
					</Environment>

					<CompositionRig>
						<Boundary fallback={<StandInBottle />}>
							<Suspense fallback={<StandInBottle />}>
								<Model url={HERO_MODEL.url} />
							</Suspense>
						</Boundary>
					</CompositionRig>

					<ContactShadows
						position={[0, -1.35, 0]}
						opacity={0.55}
						scale={6}
						blur={2.8}
						far={2}
						resolution={256}
					/>
				</Canvas>
			)}
		</div>
	);
}
