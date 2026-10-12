import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element is (nearly) on screen.
 * Used to start WebGL scenes just before they're needed and pause them when off-screen.
 *
 *   const [ref, inView] = useInView({ rootMargin: '200px 0px', initial: true });
 */
export function useInView({ rootMargin = "0px", initial = false } = {}) {
	const ref = useRef(null);
	const [inView, setInView] = useState(initial);

	useEffect(() => {
		const el = ref.current;
		if (!el || typeof IntersectionObserver === "undefined") {
			setInView(true); // no IO support: behave as before (always active)
			return;
		}
		const io = new IntersectionObserver(
			([entry]) => setInView(entry.isIntersecting),
			{ rootMargin },
		);
		io.observe(el);
		return () => io.disconnect();
	}, [rootMargin]);

	return [ref, inView];
}
