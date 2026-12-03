import { Outlet, createFileRoute } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";

import { ErrorComponent } from "@/components/ui/error-component";
import { getLandingPageQueryOptions } from "@/features/landing/api/query";
import { ShowcaseHeader } from "@/features/showcase/components/showcase-header";
import { useShowcaseData } from "@/features/showcase/hooks/use-showcase-data";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/showcase/$slug")({
	loader: async ({ context }) => {
		await context.queryClient.query(getLandingPageQueryOptions());
	},
	component: RouteComponent,
	pendingComponent: PendingComponent,
	errorComponent: ({ error, reset }) => (
		<ErrorComponent error={error} reset={() => reset()} />
	),
});

interface StickyHeaderProps {
	header: React.ReactNode | ((isScrolled: boolean) => React.ReactNode);
}

export const StickyHeader = ({ header }: StickyHeaderProps) => {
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
			{typeof header === "function" ? header(isScrolled) : header}
		</header>
	);
};

function RouteComponent() {
	const { slug } = Route.useParams();
	const { query } = useShowcaseData(slug);

	return (
		<div className="selection:bg-primary selection:text-foreground relative z-10 flex min-h-svh flex-col">
			<StickyHeader
				header={(isScrolled) => (
					<ShowcaseHeader links={query.data.links} isScrolled={isScrolled} />
				)}
			/>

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
