import { lazyLoad } from "@/lib/lazyload-component";

import {
	type BlockComponentMap,
	type BlockType,
	type LandingPageLayoutBlock,
} from "./types";

const SectionSkeleton = () => {
	return (
		<div className="h-[80svh] w-full animate-pulse overflow-hidden rounded-2xl bg-gray-300 p-2 shadow-sm" />
	);
};

export const blockComponents: BlockComponentMap = {
	hero: lazyLoad(
		() =>
			import("@/features/landing/components/hero").then(
				(mod) =>
					({ type, marqueetext, withimage, image }: BlockType<"hero">) => {
						switch (type) {
							case "marquee-hero": {
								return (
									<mod.MarqueeHero
										marqueetext={marqueetext}
										withimage={withimage}
										image={image}
									/>
								);
							}
							default:
								return null;
						}
					},
			),
		{ fallback: <SectionSkeleton />, name: "HeroBlock" },
	),
	about: lazyLoad(
		() =>
			import("@/features/landing/components/about").then(
				(mod) =>
					({ avatar }: BlockType<"about">) => (
						<mod.AboutSection avatar={avatar} />
					),
			),
		{ fallback: <SectionSkeleton />, name: "AboutBlock" },
	),
	techstack: lazyLoad(
		() =>
			import("@/features/landing/components/stack").then(
				(mod) => (_payloadProps: BlockType<"techstack">) => (
					<mod.TechStackSection />
				),
			),
		{ fallback: <SectionSkeleton />, name: "TechStackBlock" },
	),
	showcase: lazyLoad(
		() =>
			import("@/features/landing/components/showcase").then(
				(mod) =>
					({ showcases }: BlockType<"showcase">) => (
						<mod.ShowcaseSection showcases={showcases} />
					),
			),
		{ fallback: <SectionSkeleton />, name: "ShowcaseBlock" },
	),
	contact: lazyLoad(
		() =>
			import("@/features/landing/components/contact").then(
				(mod) => (_payloadProps: BlockType<"contact">) => (
					<mod.ContactSection />
				),
			),
		{ fallback: <SectionSkeleton />, name: "ContactBlock" },
	),
};

export const blockLayoutConfig: Record<
	LandingPageLayoutBlock["blockType"],
	{ id: string; className: string }
> = {
	hero: { id: "hero", className: "p-0.5" },
	about: { id: "about", className: "h-[80svh]" },
	techstack: { id: "stack", className: "h-[80svh] overflow-visible" },
	showcase: { id: "showcase", className: "h-[80svh] max-h-none" },
	contact: { id: "contact", className: "h-[80svh]" },
};
