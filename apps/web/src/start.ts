import {
	createCsrfMiddleware,
	createMiddleware,
	createStart,
} from "@tanstack/react-start";
import { getRequest, setResponseHeaders } from "@tanstack/react-start/server";

import { clientEnv } from "./config/env/env";

const normalize = (url?: string) => url?.replace(/\/+$/, "") || "";

const siteOrigin = normalize(clientEnv.VITE_UPSTREAM_URL);
const cmsOrigin = normalize(
	clientEnv.PAYLOAD_UPSTREAM_URL || process.env.PAYLOAD_UPSTREAM_URL,
);

const allowedOrigins = [siteOrigin, cmsOrigin].filter(Boolean);

const isAllowedOrigin = (origin: string | null) => {
	if (!origin) return false;
	// Payload's sandboxed Live Preview iframe sends 'null' as the Origin header
	if (origin === "null") return true;
	return allowedOrigins.includes(normalize(origin));
};

const csrfMiddleware = createCsrfMiddleware({
	filter: (ctx) => ctx.handlerType === "serverFn",
	origin: (origin) => isAllowedOrigin(origin),
});

const iframeAndCorsMiddleware = createMiddleware().server(async ({ next }) => {
	const request = getRequest();
	const origin = request.headers.get("origin");

	const headers = new Headers({
		"content-security-policy": `frame-ancestors 'self' ${cmsOrigin};`,
	});

	if (origin && isAllowedOrigin(origin)) {
		headers.set("access-control-allow-origin", origin);
		if (origin !== "null") {
			headers.set("access-control-allow-credentials", "true");
		}
		headers.set("access-control-allow-methods", "GET, POST, OPTIONS");
		headers.set(
			"access-control-allow-headers",
			request.headers.get("access-control-request-headers") ||
				"Content-Type, Authorization",
		);
		headers.set("vary", "Origin");
	}

	if (request.method === "OPTIONS") {
		return new Response(null, { status: 204, headers });
	}

	setResponseHeaders(headers);

	return next();
});

export const startInstance = createStart(() => ({
	requestMiddleware: [iframeAndCorsMiddleware, csrfMiddleware],
}));
