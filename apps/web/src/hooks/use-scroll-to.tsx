import { type ScrollToOptions } from "lenis";
import { useLenis } from "lenis/react";

export const useScrollTo = () => {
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
