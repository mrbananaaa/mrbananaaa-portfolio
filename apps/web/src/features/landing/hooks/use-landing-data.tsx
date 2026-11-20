import { useLivePreview } from "@payloadcms/live-preview-react";
import { type LandingPage } from "@repo/types/payload-types";
import { useSuspenseQuery } from "@tanstack/react-query";

import { livePreviewCfg } from "@/lib/cms";

import { getLandingPageQueryOptions } from "../api/query";

export const useLandingData = () => {
	const suspenseQuery = useSuspenseQuery(getLandingPageQueryOptions());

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
