import { Carousel } from "@/components/ui/carousel";
import { SectionHeading } from "@/components/ui/typography";

import { showcase } from "./constants";
import { ShowcaseCard } from "./showcase-card";

export const ShowcaseSection = () => {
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
							{showcase.map(({ title, desc, url }) => (
								<ShowcaseCard
									to="/showcase/$slug"
									params={{ slug: crypto.randomUUID() }}
									key={title}
									title={title}
									desc={desc}
									thumbnailUrl={url}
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
			</div>
		</div>
	);
};
