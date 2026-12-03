import { useGSAP } from "@gsap/react";
import { type Image } from "@repo/types/payload-types";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

import { isPopupulated } from "@/lib/cms";

import { type BlockType } from "../payload-blocks/types";
import { MrbananaaaAvatar } from "./mrbananaaaa-avatar";

type AboutBlockType = BlockType<"about">;

interface AboutSectionProps extends Pick<AboutBlockType, "avatar"> {}

export const AboutSection = ({ avatar }: AboutSectionProps) => {
	const containerRef = useRef(null);
	const titleRef = useRef(null);
	const paragraphRef = useRef(null);

	useGSAP(
		() => {
			if (!titleRef.current && !paragraphRef.current) return;

			const titleSplit = SplitText.create(titleRef.current, {
				type: "words",
			});
			const paragraphSplit = SplitText.create(paragraphRef.current, {
				type: "words",
			});

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: containerRef.current,
					start: "top 60%",
					end: "bottom 30%",
					scrub: 1,
					markers: false,
				},
			});

			tl.from(titleSplit.words, {
				opacity: 0.3,
				stagger: 0.1,
			})
				.from(
					".sliding-bg-primary",
					{
						backgroundPosition: "100% 0%",
						duration: 1,
						ease: "power2.out",
						stagger: 0.5,
					},
					0,
				)
				.from(
					paragraphSplit.words,
					{
						opacity: 0.5,
						stagger: 0.1,
					},
					0,
				);

			return () => {
				titleSplit.revert();
			};
		},
		{ scope: containerRef },
	);

	return (
		<div ref={containerRef} className="flex size-full items-center">
			<div className="flex w-full flex-col items-center gap-y-8 md:flex-row md:gap-x-10 md:gap-y-0 lg:justify-between xl:justify-center xl:gap-x-30">
				<div className="flex-1 md:max-w-lg">
					{avatar && isPopupulated<Image>(avatar) ? (
						<div className="size-full">
							<img
								src={avatar.url ?? ""}
								alt={avatar.alt}
								className="object-cover select-none"
							/>
						</div>
					) : (
						<MrbananaaaAvatar className="size-full" />
					)}
				</div>

				<div className="flex max-w-lg flex-col space-y-2 md:space-y-4">
					<div
						ref={titleRef}
						className="font-display selection:bg-primary z-10 text-2xl leading-[120%] font-semibold tracking-[-0.03em] md:text-3xl lg:text-4xl"
					>
						Hey, I'm {/* Added ! after the selection colors */}
						<span className="sliding-bg-primary selection:bg-foreground! selection:text-primary!">
							Devyan
						</span>{" "}
						— a{" "}
						<span className="sliding-bg-primary selection:bg-foreground! selection:text-primary!">
							self-taught
						</span>{" "}
						Full-Stack Engineer who started{" "}
						<span className="sliding-bg-primary selection:bg-foreground! selection:text-primary!">
							building software out of curiosity
						</span>{" "}
						and gradually turned it into my craft.
					</div>

					<div
						ref={paragraphRef}
						className="text-muted-foreground selection:bg-primary selection:text-foreground text-sm leading-tight tracking-[-0.06em] md:text-base"
					>
						I work across the stack, with a focus on systems, data, and scalable
						software. I enjoy designing clean APIs, working closely with
						databases, and building predictable data flows from end to end.
					</div>
				</div>
			</div>
		</div>
	);
};
