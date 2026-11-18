import { type LandingPage } from "@repo/types/payload-types";

export type LandingPageLayout = NonNullable<LandingPage["page-layout"]>;
export type LandingPageLayoutBlock = NonNullable<
	LandingPageLayout["layouts"]
>[number];

export type BlockType<T extends LandingPageLayoutBlock["blockType"]> = Extract<
	LandingPageLayoutBlock,
	{ blockType: T }
>;

export type BlockComponentMap = {
	[K in LandingPageLayoutBlock["blockType"]]: React.ComponentType<
		Extract<LandingPageLayoutBlock, { blockType: K }>
	>;
};
