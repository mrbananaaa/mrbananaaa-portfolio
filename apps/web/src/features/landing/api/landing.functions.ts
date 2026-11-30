import { type LandingPage } from "@repo/types/payload-types";
import { createServerFn } from "@tanstack/react-start";

import { type Serializable } from "@/types/serializable";

import { findLandingGlobal } from "./landing.server";

export const getLandingPage = createServerFn().handler(async () => {
	const landingGlobal = await findLandingGlobal();

	return landingGlobal as Serializable<LandingPage>;
});

export const getLandingMetadata = createServerFn().handler(async () => {
	const landingGlobal = await findLandingGlobal();
	return landingGlobal.metadata;
});

export const getHeaderLayout = createServerFn().handler(async () => {
	const landingGlobal = await findLandingGlobal();
	return landingGlobal["header-layout"];
});
