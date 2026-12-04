import { type Image } from "@repo/types/payload-types";
import { createFileRoute, notFound } from "@tanstack/react-router";

import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";
import { RichTextRender } from "@/components/ui/payload/rich-text";
import { clientEnv } from "@/config/env/env";
import { getShowcaseQueryOptions } from "@/features/showcase/api/query";
import { getShowcase } from "@/features/showcase/api/showcase.functions";
import { DeepDiveSection } from "@/features/showcase/components/deep-dive-section";
import { DetailSection } from "@/features/showcase/components/detail-section";
import { GallerySection } from "@/features/showcase/components/gallery-section";
import { HeroSection } from "@/features/showcase/components/hero-section";
import { SidebarSection } from "@/features/showcase/components/sidebar-section";
import { useShowcaseData } from "@/features/showcase/hooks/use-showcase-data";
import { isPopupulated } from "@/lib/cms";
import { absolutePublicUrl } from "@/lib/public-url";

export const Route = createFileRoute("/showcase/$slug/")({
	loader: async ({ params, context }) => {
		const { slug } = params;
		const project = await getShowcase({ data: { slug } });

		if (!project) throw notFound();

		await context.queryClient.query(getShowcaseQueryOptions(slug));

		return project;
	},
	head: ({ loaderData }) => {
		const fallbackMeta = [
			{
				title: "Portfolio Showcase — Devyan Astagiri | mrbananaaa",
			},
			{
				name: "description",
				content:
					"Explore full-stack projects, scalable APIs, and modern web applications built by Devyan Astagiri.",
			},
			{
				property: "og:title",
				content: "Portfolio Showcase — Devyan Astagiri | mrbananaaa",
			},
			{
				property: "og:description",
				content:
					"Explore full-stack projects, scalable APIs, and modern web applications built by Devyan Astagiri.",
			},
		];

		if (!loaderData)
			return {
				meta: fallbackMeta,
			};

		const { metadata, slug } = loaderData;
		const pageUrl = absolutePublicUrl(
			`/showcase/${encodeURIComponent(slug)}`,
			clientEnv.VITE_SITE_URL,
		);
		const thumbnailUrl = (metadata?.thumbnail as Image | null | undefined)?.url;
		const socialImageUrl = absolutePublicUrl(
			thumbnailUrl || "/static-og.png",
			clientEnv.VITE_SITE_URL,
		);

		return {
			meta: [
				...fallbackMeta,
				{
					title: `${metadata?.title} Showcase — Devyan Astagiri | mrbananaaa`,
				},
				{
					name: "description",
					content: `${metadata?.summary ?? ""}`,
				},
				{
					property: "og:title",
					content: `Showcase - ${metadata?.title} | mrbananaaa`,
				},
				{
					property: "og:description",
					content: `${metadata?.summary ?? ""}`,
				},
				{
					property: "og:image",
					content: socialImageUrl,
				},
				{
					property: "og:url",
					content: pageUrl,
				},

				{
					name: "twitter:card",
					content: "summary_large_image",
				},
				{
					name: "twitter:url",
					content: pageUrl,
				},
				{
					name: "twitter:image",
					content: socialImageUrl,
				},
				{
					name: "twitter:title",
					content: `${metadata?.title} Showcase — Devyan Astagiri | mrbananaaa`,
				},
				{
					name: "twitter:description",
					content: `${metadata?.summary ?? ""}`,
				},
			],
		};
	},
	component: RouteComponent,
	notFoundComponent: NotFoundComponent,
});

function RouteComponent() {
	const { slug } = Route.useParams();
	const { liveData } = useShowcaseData(slug);
	const { data } = liveData;

	const projectMediaImages =
		data.media?.images?.filter((v) => isPopupulated<Image>(v)) ?? [];

	return (
		<div className="min-h-[300svh]">
			<GridContainer space="lg">
				<GridCell offset="both">
					<HeroSection heroData={liveData.data.hero} />
				</GridCell>

				<GallerySection
					livePreviewUrl={data.hero?.["primary link"] ?? ""}
					livePreviewTitle={data.metadata?.title ?? ""}
					projectMediaImages={projectMediaImages}
					projectThumbnail={data.metadata?.thumbnail}
				/>

				<GridCell offset="both">
					<div className="flex flex-col gap-y-20 md:flex-row md:gap-x-4 md:gap-y-0">
						<div className="flex flex-1 flex-col gap-y-12">
							<DetailSection title="Context">
								<RichTextRender data={data.content?.brief?.context} />
							</DetailSection>

							<DetailSection title="Goals">
								<RichTextRender data={data.content?.brief?.goals} />
							</DetailSection>

							<DetailSection title="Constraints">
								<RichTextRender data={data.content?.brief?.constraints} />
							</DetailSection>

							<DetailSection title="Role">
								<RichTextRender data={data.content?.brief?.role} />
							</DetailSection>

							<DeepDiveSection deepDiveItems={data.content?.detail} />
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

function NotFoundComponent() {
	const { slug } = Route.useParams();

	return (
		<div className="flex min-h-[80svh] w-svw items-center justify-center">
			<div className="border-muted-foreground/20 flex flex-col items-center justify-center gap-y-12 rounded-xl border p-8 shadow-md">
				<div className="flex max-w-xs flex-col gap-y-4">
					<h2 className="font-display text-3xl font-bold tracking-[-0.06em] text-red-800">
						Yea, can't found tha shi gng. 🥀
					</h2>
					<p className="text-muted-foreground text-sm">
						What the f do u mean by{" "}
						<code className="bg-foreground/20 text-muted-foreground px-2 py-0.5 italic">
							`{slug}`
						</code>{" "}
						? huh? 🙄
					</p>
				</div>
			</div>
		</div>
	);
}
