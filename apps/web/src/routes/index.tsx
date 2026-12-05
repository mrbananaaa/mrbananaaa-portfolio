import { createFileRoute } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useEffect, useRef } from "react";

import { GridContainer } from "@/components/ui/grid/grid-container";
import { FooterSection } from "@/features/footer/components/footer";
import { LandingPageLayout } from "@/features/landing/components/landing-layout";
import { RenderBlocks } from "@/features/landing/components/payload-blocks";
import { useLandingData } from "@/features/landing/hooks/use-landing-data";
import { filterSocialLinks } from "@/features/landing/lib/utils";

export const Route = createFileRoute("/")({
	component: LandingPage,
	errorComponent: ({ error, reset }) => (
		<ErrorComponent error={error} onReset={() => reset()} />
	),
	pendingComponent: PendingComponent,
});

function LandingPage() {
	const { liveData } = useLandingData();

	const initialDataRef = useRef(liveData.data);

	useEffect(() => {
		if (initialDataRef.current === undefined && liveData.data !== undefined) {
			initialDataRef.current = liveData.data;
			return;
		}

		if (
			liveData.data !== undefined &&
			initialDataRef.current !== liveData.data
		) {
			window.location.reload();
		}
	}, [liveData.data]);

	const socialLinks = filterSocialLinks(liveData.data);

	const pageLayoutBlocks = liveData.data["page-layout"]?.layouts;
	if (pageLayoutBlocks) {
		pageLayoutBlocks.length = 0;
	}

	return (
		<LandingPageLayout footerSlot={<FooterSection socialLinks={socialLinks} />}>
			<GridContainer space="lg" className="flex min-h-300 flex-col">
				{pageLayoutBlocks && pageLayoutBlocks.length !== 0 ? (
					<RenderBlocks blocks={pageLayoutBlocks} />
				) : (
					<div className="flex min-h-[80svh] w-full items-center justify-center">
						<div className="border-muted-foreground/20 flex flex-col items-center justify-center gap-y-12 rounded-xl border p-8 shadow-md">
							<div className="flex max-w-sm flex-col gap-y-4">
								<h2 className="font-display text-3xl font-bold tracking-[-0.06em] text-red-800">
									We’re down for scheduled maintenance and expect to be back by
									maybe 1-2 Hours hehe. We’re upgrading our core systems to keep
									things running smoothly 🥀.
								</h2>

								<p className="text-muted-foreground text-sm">see ya ASAP.</p>
							</div>
						</div>
					</div>
				)}
			</GridContainer>
		</LandingPageLayout>
	);
}

function PendingComponent() {
	return (
		<div className="flex h-svh w-svw items-center justify-center">
			<div className="animate-spin">
				<Loader2 className="text-primary size-12" />
			</div>
		</div>
	);
}

function ErrorComponent({
	error,
	onReset,
}: {
	error: unknown;
	onReset: () => void;
}) {
	console.log(error);
	return (
		<div className="flex h-svh w-svw items-center justify-center">
			<div className="rounded-xl border border-red-800 bg-red-200 p-4 text-red-800">
				<div className="selection:bg-red-800 selection:text-red-200">Error</div>
				<button type="button" onClick={() => onReset()}>
					reset
				</button>
			</div>
		</div>
	);
}
