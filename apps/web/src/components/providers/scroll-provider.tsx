/*
 * Scroll Provider - Save last scroll position in local storage and
 * scroll to last position on page load using gsap scroll smoother
 * */

import gsap from "gsap";
import { type LenisRef, ReactLenis } from "lenis/react";
import { useEffect, useRef } from "react";

interface ScrollProviderProps {
	children: React.ReactNode;
}

export const ScrollProvider = ({ children }: ScrollProviderProps) => {
	const lenisRef = useRef<LenisRef | null>(null);

	useEffect(() => {
		function update(time: number): void {
			lenisRef.current?.lenis?.raf(time * 1000);
		}

		gsap.ticker.add(update);
		gsap.ticker.lagSmoothing(0);

		return () => {
			gsap.ticker.remove(update);
		};
	}, []);

	return (
		<ReactLenis
			ref={lenisRef}
			root
			options={{
				autoRaf: false,
				lerp: 0.1,
				duration: 1.2,
				syncTouch: true,
				easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
			}}
		>
			{children}
		</ReactLenis>
	);
};
