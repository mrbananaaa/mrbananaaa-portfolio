import { useLivePreview } from "@payloadcms/live-preview-react";
import { type Project } from "@repo/types/payload-types";
import { useSuspenseQuery } from "@tanstack/react-query";

import { livePreviewCfg } from "@/lib/cms";

import { getShowcaseQueryOptions } from "../api/query";

export const useShowcaseData = (slug: string) => {
	const suspenseQuery = useSuspenseQuery(getShowcaseQueryOptions(slug));

	const liveData = useLivePreview<Project>({
		initialData:
			suspenseQuery.data ||
			({ id: 0, createdAt: "", updatedAt: "" } as Project),
		depth: 2,
		...livePreviewCfg(),
	});

	return {
		query: suspenseQuery,
		liveData,
	};
};
