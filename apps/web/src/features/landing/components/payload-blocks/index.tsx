import { GridCell } from "@/components/ui/grid/grid-cell";

import { blockComponents, blockLayoutConfig } from "./block-registries";
import { type LandingPageLayout, type LandingPageLayoutBlock } from "./types";

const BlockSwitch = <T extends LandingPageLayoutBlock>({
	block,
}: {
	block: T;
}) => {
	const Component = blockComponents[block.blockType] as React.ComponentType<T>;
	const layout = blockLayoutConfig[block.blockType];

	if (!Component || !layout) return null;

	return (
		<GridCell
			offset="both"
			id={layout.id}
			className={layout.className}
			data-nav-section
		>
			<Component {...block} />
		</GridCell>
	);
};

type RenderBlocksProps = {
	blocks: LandingPageLayout["layouts"];
};

export const RenderBlocks = ({ blocks }: RenderBlocksProps) => {
	if (!blocks || blocks.length === 0) return null;

	return blocks.map((block, i) => (
		<BlockSwitch key={block.id || i} block={block} />
	));
};
