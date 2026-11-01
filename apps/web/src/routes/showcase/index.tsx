import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import LandingLayout from "@/components/layouts/landing-layout";
import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";
import { WebsiteThumbnail } from "@/features/landing/components/showcase/website-thumbnail";
import { showcase } from "@/features/landing/components/showcase/constants";

export const Route = createFileRoute("/showcase/")({
	component: RouteComponent,
});

function RouteComponent() {
	const project = showcase.at(0);

	if (!project) {
		throw new Error("Showcase example project is missing.");
	}

	return (
		<LandingLayout>
			<GridContainer space="lg">
				<GridCell offset="both">
					<div className="flex flex-col gap-y-12">
						<div className="flex flex-col gap-y-6">
							<a
								href="/"
								className="text-muted-foreground hover:text-foreground inline-flex w-fit items-center gap-x-2 text-sm transition-colors"
							>
								<ArrowLeft aria-hidden="true" size={16} />
								Back to selected work
							</a>

							<div className="flex flex-col gap-y-5">
								<p className="text-muted-foreground font-mono text-xs tracking-[0.2em] uppercase">
									Project detail example
								</p>
								<h1 className="font-display max-w-4xl text-5xl leading-[90%] font-semibold tracking-[-0.06em] md:text-7xl">
									{project.title}
								</h1>
								<p className="text-muted-foreground max-w-2xl text-lg leading-relaxed md:text-xl">
									{project.desc}
								</p>
								<a
									href={project.url}
									target="_blank"
									rel="noreferrer"
									className="text-primary inline-flex w-fit items-center gap-x-2 text-sm font-medium underline-offset-4 hover:underline"
								>
									Visit project
									<ArrowUpRight aria-hidden="true" size={16} />
								</a>
							</div>
						</div>

						<div className="bg-muted border-foreground/20 aspect-video w-full overflow-hidden rounded-xl border-[0.1px]">
							<WebsiteThumbnail
								src={project.url}
								title={project.title}
								width={1280}
								height={720}
								baseWidth={1280}
								baseHeight={720}
								className="size-full"
							/>
						</div>

						<div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(220px,0.6fr)]">
							<div className="flex flex-col gap-y-10">
								<section className="flex flex-col gap-y-3">
									<h2 className="font-display text-2xl font-semibold tracking-[-0.05em]">
										Overview
									</h2>
									<p className="text-muted-foreground max-w-2xl leading-relaxed">
										This project is the portfolio site you are exploring now.
										It is designed and engineered as a fast, accessible, and
										interactive hub for a professional journey and creative
										projects.
									</p>
								</section>

								<section className="flex flex-col gap-y-3">
									<h2 className="font-display text-2xl font-semibold tracking-[-0.05em]">
										What this page can explain
									</h2>
									<p className="text-muted-foreground max-w-2xl leading-relaxed">
										A finished project detail page can use this space to
										explain the original context, the decisions behind the
										work, selected features, and what was learned. The
										content is intentionally concise here so the structure can
										be reused for other projects.
									</p>
								</section>
							</div>

							<aside className="flex flex-col gap-y-8">
								<div className="flex flex-col gap-y-3">
									<h2 className="font-display text-lg font-semibold tracking-[-0.04em]">
										Technology
									</h2>
									<ul className="text-muted-foreground flex flex-wrap gap-2 text-sm">
										{["React", "TanStack Router", "Vite", "Tailwind CSS", "GSAP"].map(
											(item) => (
												<li
													key={item}
													className="bg-muted border-foreground/20 rounded-full border-[0.1px] px-3 py-1"
												>
													{item}
												</li>
											),
										)}
									</ul>
								</div>

								<div className="flex flex-col gap-y-3">
									<h2 className="font-display text-lg font-semibold tracking-[-0.04em]">
										Project link
									</h2>
									<a
										href={project.url}
										target="_blank"
										rel="noreferrer"
										className="text-muted-foreground hover:text-foreground inline-flex items-center gap-x-2 text-sm break-all transition-colors"
									>
										{project.url}
										<ArrowUpRight aria-hidden="true" size={16} />
									</a>
								</div>
							</aside>
						</div>
					</div>
				</GridCell>
			</GridContainer>
		</LandingLayout>
	);
}
