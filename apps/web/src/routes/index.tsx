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

	return (
		<LandingPageLayout footerSlot={<FooterSection socialLinks={socialLinks} />}>
			<GridContainer space="lg" className="flex min-h-300 flex-col">
				<RenderBlocks blocks={liveData.data["page-layout"]?.layouts} />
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
