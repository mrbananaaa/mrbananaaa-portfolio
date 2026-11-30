import { queryOptions } from "@tanstack/react-query";

import { getHeaderLayout, getLandingPage } from "./landing.functions";
import { landingPageKey } from "./query-key";

// WARN: Change with getlandingpage
export const getHeaderQueryOptions = () => {
	return queryOptions({
		queryKey: landingPageKey.header(),
		queryFn: () => getHeaderLayout(),
	});
};

export const getLandingPageQueryOptions = () => {
	return queryOptions({
		queryKey: landingPageKey.all,
		queryFn: () => getLandingPage(),
	});
};
