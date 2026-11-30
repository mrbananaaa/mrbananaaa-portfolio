import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

import { Marquee } from "@/components/ui/marquee";
import { Logo } from "@/components/ui/mrbananaaa-logo";

export { MarqueeHero } from "./marquee-hero";

const rows = [
	{
		id: crypto.randomUUID(),
		text: "Passionate Craftsmanship.",
		reverse: false,
	},
	{
		id: crypto.randomUUID(),
		text: "Where Beauty Meets Simplicity.",
		reverse: true,
	},
	{
		id: crypto.randomUUID(),
		text: "Passionate Craftsmanship.",
		reverse: false,
	},
	{
		id: crypto.randomUUID(),
		text: "Where Beauty Meets Simplicity.",
		reverse: true,
	},
] as const;

const MarqueeList = () => {
	return (
		<>
			{rows.map((row) => {
				return (
					<Marquee
						key={`top-${row.id}`}
						text={row.text}
						reverse={row.reverse}
						loops={1}
						copies={8} // ← bump for wide desktop if the edge opens up
					/>
				);
			})}
		</>
	);
};

const AnimatedLogo = () => {
	const containerRef = useRef(null);

	useGSAP(
		() => {
			const el = containerRef.current;
			if (!el) return;

			gsap.to(el, {
				rotation: 360,
				duration: 8,
				ease: "none",
				repeat: -1,
				transformOrigin: "center center",
			});
		},
		{ scope: containerRef },
	);

	return <Logo ref={containerRef} />;
};

export const HeroSection = () => {
	return (
		<div className="w-full overflow-hidden rounded-2xl p-2 shadow-sm">
			<div className="grid h-[80svh] w-full grid-cols-1 grid-rows-1 overflow-hidden rounded-xl 2xl:h-[50svh]">
				{/* BG */}
				<div className="relative z-10 col-start-1 row-start-1 size-full min-h-0 min-w-0">
					<div className="absolute top-1">
						<MarqueeList />
					</div>

					<div className="absolute bottom-1">
						<MarqueeList />
					</div>
				</div>

				{/* <div className="bg-foreground/20 z-15 col-start-1 row-start-1 size-full min-h-0 min-w-0 overflow-hidden" /> */}

				{/* FG */}
				<div className="relative z-20 col-start-1 row-start-1 flex size-full items-center justify-center overflow-hidden">
					<div className="absolute inset-0 size-full place-self-center">
						<div className="mx-auto flex size-full items-center justify-center overflow-hidden">
							<div className="flex h-[calc(1/2.8*100%)] max-w-sm items-center overflow-hidden sm:max-w-lg md:h-[calc(1/2.5*100%)] md:w-full">
								<div className="border-primary rounded-full border-[1.5px] p-3">
									<AnimatedLogo />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
