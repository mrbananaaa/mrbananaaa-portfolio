import { useLivePreview } from "@payloadcms/live-preview-react";
import { type LandingPage } from "@repo/types/payload-types";
import { useSuspenseQuery } from "@tanstack/react-query";

import { livePreviewCfg } from "@/lib/cms";

import { getLandingPageQueryOptions } from "../api/query";

const TWENTY_FOUR_HOURS = 1000 * 60 * 60 * 24;

export const useLandingData = () => {
	const suspenseQuery = useSuspenseQuery({
		...getLandingPageQueryOptions(),
		staleTime: TWENTY_FOUR_HOURS,
		gcTime: TWENTY_FOUR_HOURS,
		refetchOnMount: true,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
	});

	// live preview data from payload cms
	const liveData = useLivePreview<LandingPage>({
		initialData: suspenseQuery.data,
		...livePreviewCfg(),
	});

	return {
		query: suspenseQuery,
		liveData,
	};
};
