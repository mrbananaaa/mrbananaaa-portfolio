import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef } from "react";

interface LandingAnimationProps {
	onFinish: () => void;
}

export const LandingAnimation = ({ onFinish }: LandingAnimationProps) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const finishTimeoutRef = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (finishTimeoutRef.current !== null) {
				window.clearTimeout(finishTimeoutRef.current);
			}
		};
	}, []);

	useGSAP(
		() => {
			if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
				onFinish();
				return;
			}

			const tl = gsap.timeline();

			tl.to("#main-box", {
				width: 200,
				height: 200,
				borderRadius: "50%",
				duration: 0.8,
				ease: "power4.inOut",
			})
				.to("#main-box", {
					duration: 0.4,
					ease: "power4.inOut",
					backgroundImage: "url('/logo-light.svg')",
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
					backgroundSize: "cover",
				})
				.to("#main-box", {
					width: 300,
					height: 300,
					duration: 0.2,
					ease: "bounce",
					backgroundImage: "url('/logo-dark.svg')",
				})
				.to("#main-box", {
					delay: 0.8,
					width: 200,
					height: 200,
					duration: 0.4,
					ease: "bounce",
				})
				.to("#main-box", {
					delay: 0.4,
					width: 0,
					height: 0,
					duration: 0.2,
					onComplete: () => {
						finishTimeoutRef.current = window.setTimeout(onFinish, 200);
					},
				})
				.to(containerRef.current, {
					opacity: 0,
					width: 0,
					height: 0,
					display: "none",
					duration: 0.1,
					ease: "power3.out",
				});
		},
		{ scope: containerRef },
	);

	return (
		<div ref={containerRef} className="bg-background fixed inset-0 z-100">
			<div className="flex h-svh w-svw items-center justify-center">
				<div id="main-box" className="bg-primary size-full"></div>
			</div>
		</div>
	);
};
