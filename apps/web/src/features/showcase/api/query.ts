import { queryOptions } from "@tanstack/react-query";

import { showcaseKey } from "./query-key";
import { getShowcase } from "./showcase.functions";

export const getShowcaseQueryOptions = (slug: string) => {
	return queryOptions({
		queryKey: showcaseKey.detail(slug),
		queryFn: () => getShowcase({ data: { slug } }),
	});
};
