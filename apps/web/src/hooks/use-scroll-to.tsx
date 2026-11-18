import { type ScrollToOptions } from "lenis";
import { useLenis } from "lenis/react";

export const useScrollTo = () => {
	// const { contextSafe } = useGSAP();

	// const _scrollTo = contextSafe((target: string) => {
	// 	gsap.to(window, {
	// 		duration: 0.2,
	// 		ease: "none",
	// 		scrollTo: {
	// 			y: target === "#" ? 0 : target,
	// 			offsetY: 120,
	// 		},
	// 	});
	// });

	const lenis = useLenis();

	const scrollTo = (
		target: string | number | HTMLElement,
		options?: ScrollToOptions,
	) => {
		lenis?.scrollTo(target, {
			offset: -120,
			duration: 1.4,
			easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
			...options,
		});
	};

	return {
		scrollTo,
	};
};
