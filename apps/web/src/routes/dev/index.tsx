import { DEV_WORDS } from "@repo/constants";
import { createFileRoute, notFound } from "@tanstack/react-router";

import { GridContainer } from "@/components/ui/grid/grid-container";
import { RenderBlocks } from "@/features/landing/components/payload-blocks";
import { useLandingData } from "@/features/landing/hooks/use-landing-data";

export const Route = createFileRoute("/dev/")({
	loader: async () => {
		const isDev = import.meta.env.DEV;

		if (!isDev) {
			throw notFound();
		}

		return {};
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { liveData } = useLandingData();

	const pageLayout = liveData.data["page-layout"];

	return (
		<div className="flex min-h-svh w-svw flex-col items-center justify-center gap-y-20 py-20">
			<div className="flex min-w-1/3 flex-col gap-y-2 rounded-lg border border-white/50 p-4">
				<div className="text-lg font-medium">
					HMR message from @repo/constants:
				</div>

				<div className="max-w-sm text-sm text-slate-400">{DEV_WORDS}</div>

				<div>the docker compose dev working!</div>

				<div>not that fast but okay!</div>

				<div>
					<div>Part of payload: </div>
				</div>
			</div>

			<div>Payload stuff</div>

			<GridContainer space="lg" className="flex min-h-300 flex-col">
				<RenderBlocks blocks={pageLayout?.layouts} />
			</GridContainer>
		</div>
	);
}
