import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

import { Marquee } from "@/components/ui/marquee";
import { Logo } from "@/components/ui/mrbananaaa-logo";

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
						loops={2}
						copies={6} // ← bump for wide desktop if the edge opens up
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

				{/* <div className="z-15 col-start-1 row-start-1 h-full min-h-0 w-full min-w-0 overflow-hidden bg-foreground/20" /> */}

				{/* FG */}
				<div className="relative z-20 col-start-1 row-start-1 flex size-full items-center justify-center overflow-hidden">
					<div className="absolute inset-0 w-full place-self-center">
						<div className="mx-auto flex h-52 max-w-sm items-center overflow-hidden sm:max-w-lg md:h-40 md:max-w-3xl lg:h-52">
							<div className="border-primary flex items-center justify-center overflow-hidden rounded-full border-[1.5px] p-3">
								<AnimatedLogo />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
