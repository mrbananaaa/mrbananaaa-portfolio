import { Link, Outlet, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";

import { ErrorComponent } from "@/components/ui/error-component";
import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";
import { getLandingPageQueryOptions } from "@/features/landing/api/query";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/showcase")({
	loader: async ({ context }) => {
		await context.queryClient.query(getLandingPageQueryOptions());
	},
	component: RouteComponent,
	pendingComponent: PendingComponent,
	errorComponent: ({ error, reset }) => (
		<ErrorComponent error={error} reset={() => reset()} />
	),
});

export const StickyHeader = () => {
	const isScrolled = useScrolled(80);

	return (
		<header
			className={cn(
				"fixed top-0 z-60 w-full transition-[box-shadow,backdrop-filter] duration-300",
				isScrolled
					? "bg-background/70 shadow-sm backdrop-blur-lg"
					: "bg-transparent backdrop-blur-none",
			)}
		>
			<GridContainer>
				<GridCell offset="both" className="px-4 py-12">
					<nav className="flex items-center justify-between">
						<Link
							to="/"
							hash="showcase"
							hashScrollIntoView={{ behavior: "smooth", block: "start" }}
							className="text-muted-foreground hover:text-foreground inline-flex w-fit items-center gap-x-2 text-sm transition-colors"
						>
							<ArrowLeft aria-hidden="true" size={16} />
							Back to selected work
						</Link>
					</nav>
				</GridCell>
			</GridContainer>
		</header>
	);
};

function RouteComponent() {
	return (
		<div className="selection:bg-primary selection:text-foreground relative z-10 flex min-h-svh flex-col">
			<StickyHeader />

			<main className="relative flex-1 py-28">
				<Outlet />
			</main>
		</div>
	);
}

function PendingComponent() {
	return (
		<div className="flex h-[80svh] w-screen items-center justify-center">
			<Loader2 className="text-primary size-24 animate-spin" />
		</div>
	);
}
