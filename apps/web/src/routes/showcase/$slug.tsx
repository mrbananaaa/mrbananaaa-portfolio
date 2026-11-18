import { createFileRoute } from "@tanstack/react-router";

import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";
import { SidebarHeading } from "@/components/ui/typography";
import { DetailSection } from "@/features/showcase/components/detail-section";
import { ExternalProjectLink } from "@/features/showcase/components/external-project-link";

export const Route = createFileRoute("/showcase/$slug")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="min-h-[300svh]">
			<GridContainer>
				<GridCell offset="both">
					<div className="flex max-w-4xl flex-col gap-y-5">
						{/* INFO: eyebrow? */}
						<p className="text-muted-foreground font-mono text-xs tracking-[0.2em] uppercase">
							Personal Case Study
						</p>

						{/* INFO: title */}
						<h1 className="font-display text-5xl leading-[90%] font-semibold tracking-[-0.06em] md:text-7xl">
							A Portfolio built as living interface
						</h1>

						{/* INFO: summary */}
						<p className="text-muted-foreground max-w-3xl text-lg leading-relaxed md:text-xl">
							A static case-study prototype showing how a project can be
							explained through context, decisions, implementation details, and
							honest next steps.
						</p>

						{/* INFO: project link */}
						<ExternalProjectLink href="https://mrbananaaa.vercel.app">
							Visit the live project
						</ExternalProjectLink>
					</div>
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
								<p>context section</p>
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

						{/* INFO: right side */}
						<aside className="flex w-1/4 flex-col gap-y-10">
							<div className="flex flex-col gap-y-3">
								{/* INFO: Section title */}
								<SidebarHeading>Selected Features</SidebarHeading>
							</div>

							<div className="flex flex-col gap-y-3">
								{/* INFO: Section title */}
								<SidebarHeading>Technology</SidebarHeading>
							</div>

							<div className="flex flex-col gap-y-3">
								{/* INFO: Section title */}
								<SidebarHeading>Links and Media</SidebarHeading>
							</div>
						</aside>
					</div>
				</GridCell>
			</GridContainer>
		</div>
	);
}
