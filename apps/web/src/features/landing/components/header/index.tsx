import { useLivePreview } from "@payloadcms/live-preview-react";
import { type LandingPage } from "@repo/types/payload-types";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";

import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";
import { livePreviewCfg } from "@/lib/cms";

import { getLandingPageQueryOptions } from "../../api/query";
import { HeaderComponent } from "./header-component";
import { HeaderSkeleton } from "./header-skeleton";

const HeaderData = () => {
	const { data: landingPageInitialData } = useSuspenseQuery(
		getLandingPageQueryOptions(),
	);
	const { data: landingPageData } = useLivePreview<LandingPage>({
		initialData: landingPageInitialData,
		depth: 2,
		...livePreviewCfg(),
	});

	return <HeaderComponent headerData={landingPageData["header-layout"]} />;
};

export const LandingHeader = () => {
	return (
		<GridContainer>
			<GridCell className="px-0 py-7">
				<Suspense fallback={<HeaderSkeleton />}>
					<HeaderData />
				</Suspense>
			</GridCell>
		</GridContainer>
	);
};
