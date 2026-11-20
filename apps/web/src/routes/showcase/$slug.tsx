import { createFileRoute, notFound } from "@tanstack/react-router";

import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";
import { RichTextRender } from "@/components/ui/payload/rich-text";
import { getShowcaseQueryOptions } from "@/features/showcase/api/query";
import { getShowcase } from "@/features/showcase/api/showcase.functions";
import { DetailSection } from "@/features/showcase/components/detail-section";
import { HeroSection } from "@/features/showcase/components/hero-section";
import { SidebarSection } from "@/features/showcase/components/sidebar-section";
import { useShowcaseData } from "@/features/showcase/hooks/use-showcase-data";

export const Route = createFileRoute("/showcase/$slug")({
	loader: async ({ params, context }) => {
		const { slug } = params;
		const project = await getShowcase({ data: { slug } });

		if (!project) {
			throw notFound();
		}

		await context.queryClient.query(getShowcaseQueryOptions(slug));
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { slug } = Route.useParams();
	const { liveData } = useShowcaseData(slug);
	const { data } = liveData;

	return (
		<div className="min-h-[300svh]">
			<GridContainer>
				<GridCell offset="both">
					<HeroSection heroData={liveData.data.hero} />
				</GridCell>

				{/* TODO: Thumbnail / gallery */}
				<GridCell offset="both">
					<div>figure</div>
				</GridCell>

				<GridCell offset="both">
					<div className="flex flex-col md:flex-row md:gap-x-4">
						{/* INFO: left side */}
						<div className="flex flex-1 flex-col gap-y-12">
							<DetailSection title="Context">
								<RichTextRender data={data.content?.brief?.context} />
							</DetailSection>

							<DetailSection title="Goals">
								<p>goals section</p>
							</DetailSection>

							<DetailSection title="Constraints">
								<p>constraints section</p>
							</DetailSection>

							<DetailSection title="Role">
								<p>role section</p>
							</DetailSection>

							<section className="flex flex-col gap-y-8">
								<div>Deep dive</div>
							</section>
						</div>

						<SidebarSection
							features={data.content?.features}
							technologies={data.technologies}
							links={data.links}
							media={data.media}
						/>
					</div>
				</GridCell>
			</GridContainer>
		</div>
	);
}
