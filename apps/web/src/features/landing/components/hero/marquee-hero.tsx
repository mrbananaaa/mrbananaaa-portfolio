import { useGSAP } from "@gsap/react";
import { type Image } from "@repo/types/payload-types";
import gsap from "gsap";
import { useRef } from "react";

import { Marquee } from "@/components/ui/marquee";
import { Logo } from "@/components/ui/mrbananaaa-logo";
import { isPopupulated } from "@/lib/cms";

import { type BlockType } from "../payload-blocks/types";

type HeroBlockType = BlockType<"hero">;

interface MarqueeRowItem {
	id: string;
	text: string;
	reverse: boolean;
}

const MarqueeList = ({ rows }: { rows: MarqueeRowItem[] }) => {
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

const AnimatedLogo = ({ image }: { image: Image }) => {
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

	return <Logo ref={containerRef} url={image.url ?? "/logo-dark.svg"} />;
};

interface MarqueeHeroProps
	extends Pick<HeroBlockType, "marqueetext" | "withimage" | "image"> {}

export const MarqueeHero = ({
	marqueetext,
	withimage,
	image,
}: MarqueeHeroProps) => {
	if (!marqueetext) return;

	const normalizedRows: MarqueeRowItem[] =
		marqueetext.length === 0 || undefined
			? []
			: Array.from({ length: 4 }, (_, index) => {
					const sourceItem = marqueetext[index % marqueetext.length];

					return {
						id: `${sourceItem?.id ? sourceItem?.id : index}-${crypto.randomUUID()}`,
						text: sourceItem?.text ?? "",
						reverse: index % 2 === 0,
					};
				});

	return (
		<div className="w-full overflow-hidden rounded-2xl p-2 shadow-sm">
			<div className="grid h-[80svh] w-full grid-cols-1 grid-rows-1 overflow-hidden rounded-xl 2xl:h-[75svh]">
				{/* BG */}
				<div className="relative z-10 col-start-1 row-start-1 size-full min-h-0 min-w-0">
					<div className="absolute top-1">
						<MarqueeList rows={normalizedRows} />
					</div>

					<div className="absolute bottom-1">
						<MarqueeList rows={normalizedRows} />
					</div>
				</div>

				{/* <div className="bg-foreground/20 z-15 col-start-1 row-start-1 size-full min-h-0 min-w-0 overflow-hidden" /> */}

				{/* FG */}
				<div className="relative z-20 col-start-1 row-start-1 flex size-full items-center justify-center overflow-hidden">
					<div className="absolute inset-0 size-full place-self-center">
						<div className="mx-auto flex size-full items-center justify-center overflow-hidden">
							<div className="flex h-[calc(1/2.8*100%)] max-w-sm items-center overflow-hidden sm:max-w-lg md:h-[calc(1/2.5*100%)] md:w-full">
								{withimage && isPopupulated<Image>(image) && (
									<div className="border-primary rounded-full border-[1.5px] p-3">
										<AnimatedLogo image={image} />
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
