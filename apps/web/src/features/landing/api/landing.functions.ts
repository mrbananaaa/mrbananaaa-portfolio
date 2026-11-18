import { createServerFn } from "@tanstack/react-start";

import { findLandingGlobal } from "./landing.server";

export const getLandingPage = createServerFn().handler(async () => {
	return await findLandingGlobal();
});

export const getLandingMetadata = createServerFn().handler(async () => {
	const landingGlobal = await findLandingGlobal();
	return landingGlobal.metadata;
});

export const getHeaderLayout = createServerFn().handler(async () => {
	const landingGlobal = await findLandingGlobal();
	return landingGlobal["header-layout"];
});
