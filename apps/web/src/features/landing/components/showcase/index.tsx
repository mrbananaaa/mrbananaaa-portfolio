import { type Project } from "@repo/types/payload-types";

import { Carousel } from "@/components/ui/carousel";
import { SectionHeading } from "@/components/ui/typography";
import { isPopupulated } from "@/lib/cms";

import { type BlockType } from "../payload-blocks/types";
import { showcase } from "./constants";
import { ShowcaseCard } from "./showcase-card";

type ShowcaseBlockType = BlockType<"showcase">;

interface ShowcaseSectionProps extends Pick<ShowcaseBlockType, "showcases"> {}

export const ShowcaseSection = ({ showcases }: ShowcaseSectionProps) => {
	const projectShowcases =
		showcases?.filter((v) => isPopupulated<Project>(v)) ?? [];

	return (
		<div className="flex size-full items-center justify-center">
			<div className="flex w-full flex-col">
				<SectionHeading
					title="Selected Work"
					subtitle="Project that I've already done in the past"
				/>

				<div className="flex flex-col overflow-hidden">
					<div className="border-foreground/20 h-80 overflow-hidden rounded-xl border-[0.1px] p-2">
						<Carousel
							className="rounded-lg p-0.5"
							options={{ startSnap: 0, align: "center", dragFree: true }}
						>
							{projectShowcases.map(({ id, metadata, hero, slug }) => (
								<ShowcaseCard
									to="/showcase/$slug"
									params={{ slug: slug ?? "not-found" }}
									key={id}
									title={hero?.title ?? "title"}
									desc={metadata?.summary ?? "summary"}
									thumbnailUrl={hero?.["primary link"] ?? ""}
									className="carousel-item"
								/>
							))}

							{showcase.length <= 6 && (
								<div className="bg-muted-foreground/20 group hover:bg-muted-foreground/80 hover:shadow-foreground/20 border-foreground/20 carousel-item selection:bg-primary selection:text-foreground flex h-full w-67.5 cursor-default items-center justify-center gap-y-8 rounded-lg border-[0.1px] p-2 transition-colors duration-400 hover:shadow-sm">
									<div className="font-display text-muted text-center text-2xl leading-[85%] font-semibold tracking-[-0.06em]">
										<p>Coming</p>
										<p>Soon+</p>
									</div>
								</div>
							)}
						</Carousel>
					</div>
				</div>

				<div className="text-center">
					<span className="text-muted-foreground mt-2 box-content block text-center text-xs leading-[80%] tracking-[-0.06em] select-none">
						<span className="bg-muted">
							Hint: click on the card to get the showcase details
						</span>
					</span>
				</div>
			</div>
		</div>
	);
};
