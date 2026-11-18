import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";
import { env } from "@/config/env";
import { LandingPageLayout } from "@/features/landing/components/landing-layout";
import { WebsiteThumbnail } from "@/features/landing/components/showcase/website-thumbnail";

export const Route = createFileRoute("/showcase/static")({
	loader: () => {
		if (env.NODE_ENV === "production") {
			throw notFound();
		}
	},
	component: RouteComponent,
});

const exampleProject = {
	title: "A portfolio built as a living interface",
	eyebrow: "Example case study",
	summary:
		"A static case-study prototype showing how a project can be explained through context, decisions, implementation details, and honest next steps.",
	url: "https://mrbananaaa.vercel.app",
	previewTitle: "Example portfolio project preview",
	technology: ["React", "TanStack Router", "Vite", "Tailwind CSS", "GSAP"],
};

const deepDive = [
	{
		title: "A clear home for the work",
		problem:
			"Portfolio visitors need a quick way to understand who built the work, what the project is, and where to explore next.",
		decision:
			"Use a focused landing page with distinct sections for introduction, background, technology, selected work, and contact.",
		implementation:
			"The page composes those sections through the existing landing layout and responsive grid primitives.",
		result:
			"The site has a simple narrative path: establish context, show evidence, then provide a direct way to continue the conversation.",
	},
	{
		title: "Interaction without hiding the content",
		problem:
			"Motion can make a portfolio feel expressive, but it should not make the important information difficult to read or navigate.",
		decision:
			"Treat animation as progressive enhancement and keep the page content available in the document structure.",
		implementation:
			"Hover treatments, the intro animation, and section reveals are layered on top of semantic headings, links, and descriptive text.",
		result:
			"The visual language stays playful while the page remains understandable when motion is reduced or unavailable.",
	},
	{
		title: "A detail page that can grow",
		problem:
			"One short showcase card cannot explain the decisions, constraints, or lessons behind a project.",
		decision:
			"Give each project a repeatable case-study structure instead of writing one-off marketing copy.",
		implementation:
			"This prototype separates context, goals, role, deep dives, selected features, outcome, and lessons into independent sections.",
		result:
			"Future projects can reuse the same page shape while still having their own evidence, visuals, and voice.",
	},
];

const selectedFeatures = [
	{
		title: "Responsive project narrative",
		description:
			"Long-form content is arranged in readable sections that move from a wide desktop layout to a single-column mobile flow.",
	},
	{
		title: "Live project preview",
		description:
			"The existing website thumbnail primitive provides a visual preview while the written case study explains the work around it.",
	},
	{
		title: "Reusable content blocks",
		description:
			"Each deep-dive block follows Problem → Decision → Implementation → Result, making the writing easier to repeat and review.",
	},
];

function ExternalProjectLink({ children }: { children: React.ReactNode }) {
	return (
		<a
			href={exampleProject.url}
			target="_blank"
			rel="noreferrer"
			className="text-primary inline-flex w-fit items-center gap-x-2 text-sm font-medium underline-offset-4 hover:underline"
		>
			{children}
			<ArrowUpRight aria-hidden="true" size={16} />
		</a>
	);
}

function DetailSection({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="flex flex-col gap-y-3">
			<h2 className="font-display text-2xl font-semibold tracking-[-0.05em]">
				{title}
			</h2>
			<div className="text-muted-foreground max-w-3xl leading-relaxed">
				{children}
			</div>
		</section>
	);
}

function RouteComponent() {
	return (
		<LandingPageLayout>
			<GridContainer space="lg">
				<GridCell offset="both">
					<div className="flex flex-col gap-y-16">
						<header className="flex flex-col gap-y-7">
							<a
								href="/#showcase"
								className="text-muted-foreground hover:text-foreground inline-flex w-fit items-center gap-x-2 text-sm transition-colors"
							>
								<ArrowLeft aria-hidden="true" size={16} />
								Back to selected work
							</a>

							<div className="flex max-w-4xl flex-col gap-y-5">
								<p className="text-muted-foreground font-mono text-xs tracking-[0.2em] uppercase">
									{exampleProject.eyebrow}
								</p>
								<h1 className="font-display text-5xl leading-[90%] font-semibold tracking-[-0.06em] md:text-7xl">
									{exampleProject.title}
								</h1>
								<p className="text-muted-foreground max-w-3xl text-lg leading-relaxed md:text-xl">
									{exampleProject.summary}
								</p>
								<ExternalProjectLink>
									Visit the live project
								</ExternalProjectLink>
							</div>
						</header>

						<figure className="flex flex-col gap-y-3">
							<div className="bg-muted border-foreground/20 aspect-video w-full overflow-hidden rounded-xl border-[0.1px]">
								<WebsiteThumbnail
									src={exampleProject.url}
									title={exampleProject.previewTitle}
									width={1280}
									height={720}
									baseWidth={1280}
									baseHeight={720}
									className="size-full"
								/>
							</div>
							<figcaption className="text-muted-foreground text-sm">
								Media placeholder: replace this preview with an approved
								screenshot, recording, or project-specific visual when the
								content is ready.
							</figcaption>
						</figure>

						<div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(220px,0.6fr)]">
							<div className="flex flex-col gap-y-12">
								<DetailSection title="Context">
									<p>
										This is a deliberately static example of a portfolio case
										study. Its purpose is to show how a project page can turn a
										short showcase card into a useful explanation of the work,
										without requiring a CMS or a database.
									</p>
								</DetailSection>

								<DetailSection title="Goals">
									<ul className="list-disc space-y-2 pl-5">
										<li>
											Make the project purpose understandable at a glance.
										</li>
										<li>
											Show the reasoning behind key design and implementation
											choices.
										</li>
										<li>
											Leave room for evidence, screenshots, and honest
											limitations.
										</li>
									</ul>
								</DetailSection>

								<DetailSection title="Constraints">
									<ul className="list-disc space-y-2 pl-5">
										<li>
											The prototype uses static TypeScript content rather than
											CMS data.
										</li>
										<li>
											No performance metrics, client claims, or business
											outcomes are asserted here.
										</li>
										<li>
											Media is represented by a replaceable preview until
											project-specific assets are available.
										</li>
									</ul>
								</DetailSection>

								<DetailSection title="Role">
									<p>
										[NEEDS INPUT] Describe the contribution for the real
										project: for example, product direction, visual design,
										frontend implementation, backend work, deployment, or
										maintenance. Keep this section specific to work that can be
										supported with evidence.
									</p>
								</DetailSection>

								<section className="flex flex-col gap-y-8">
									<div className="flex flex-col gap-y-3">
										<h2 className="font-display text-2xl font-semibold tracking-[-0.05em]">
											Deep dive
										</h2>
										<p className="text-muted-foreground max-w-3xl leading-relaxed">
											Use the same four-part pattern for each meaningful
											decision. It keeps the story concrete and separates what
											happened from what still needs project-specific input.
										</p>
									</div>

									<div className="flex flex-col gap-y-10">
										{deepDive.map((item, index) => (
											<article
												key={item.title}
												className="border-foreground/20 flex flex-col gap-y-5 border-l-2 pl-5"
											>
												<p className="text-muted-foreground font-mono text-xs tracking-[0.2em] uppercase">
													Decision {String(index + 1).padStart(2, "0")}
												</p>
												<h3 className="font-display text-xl font-semibold tracking-[-0.04em]">
													{item.title}
												</h3>
												<dl className="grid gap-4 text-sm md:grid-cols-2">
													<div>
														<dt className="text-foreground font-medium">
															Problem
														</dt>
														<dd className="text-muted-foreground mt-1 leading-relaxed">
															{item.problem}
														</dd>
													</div>
													<div>
														<dt className="text-foreground font-medium">
															Decision
														</dt>
														<dd className="text-muted-foreground mt-1 leading-relaxed">
															{item.decision}
														</dd>
													</div>
													<div>
														<dt className="text-foreground font-medium">
															Implementation
														</dt>
														<dd className="text-muted-foreground mt-1 leading-relaxed">
															{item.implementation}
														</dd>
													</div>
													<div>
														<dt className="text-foreground font-medium">
															Result
														</dt>
														<dd className="text-muted-foreground mt-1 leading-relaxed">
															{item.result}
														</dd>
													</div>
												</dl>
											</article>
										))}
									</div>
								</section>

								<DetailSection title="Outcome">
									<p>
										The result of this prototype is a repeatable page structure
										for turning project notes into a case study. For a real
										project, replace this example with evidence such as shipping
										status, user feedback, measurable improvements, or a clear
										statement that the work is still in progress.
									</p>
								</DetailSection>

								<DetailSection title="Lessons and next steps">
									<ul className="list-disc space-y-2 pl-5">
										<li>Collect project facts before polishing the writing.</li>
										<li>
											Prefer a small number of specific decisions over a long
											general description.
										</li>
										<li>
											Move the same content shape into Payload only after the
											static model is stable.
										</li>
									</ul>
								</DetailSection>
							</div>

							<aside className="flex flex-col gap-y-10">
								<div className="flex flex-col gap-y-3">
									<h2 className="font-display text-lg font-semibold tracking-[-0.04em]">
										Selected features
									</h2>
									<div className="flex flex-col gap-y-5">
										{selectedFeatures.map((feature) => (
											<div
												key={feature.title}
												className="flex flex-col gap-y-1"
											>
												<h3 className="font-medium">{feature.title}</h3>
												<p className="text-muted-foreground text-sm leading-relaxed">
													{feature.description}
												</p>
											</div>
										))}
									</div>
								</div>

								<div className="flex flex-col gap-y-3">
									<h2 className="font-display text-lg font-semibold tracking-[-0.04em]">
										Technology
									</h2>
									<ul className="text-muted-foreground flex flex-wrap gap-2 text-sm">
										{exampleProject.technology.map((item) => (
											<li
												key={item}
												className="bg-muted border-foreground/20 rounded-full border-[0.1px] px-3 py-1"
											>
												{item}
											</li>
										))}
									</ul>
								</div>

								<div className="flex flex-col gap-y-3">
									<h2 className="font-display text-lg font-semibold tracking-[-0.04em]">
										Links and media
									</h2>
									<p className="text-muted-foreground text-sm leading-relaxed">
										[NEEDS INPUT] Add repository links, production URLs,
										screenshots, diagrams, or recordings that support the case
										study.
									</p>
									<ExternalProjectLink>Open project link</ExternalProjectLink>
								</div>
							</aside>
						</div>
					</div>
				</GridCell>
			</GridContainer>
		</LandingPageLayout>
	);
}
