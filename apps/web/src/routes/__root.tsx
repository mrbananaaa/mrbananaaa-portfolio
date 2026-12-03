import { type Image } from "@repo/types/payload-types";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { type QueryClient } from "@tanstack/react-query";
import {
	HeadContent,
	Outlet,
	Scripts,
	createRootRouteWithContext,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import { AppProvider } from "@/components/providers/app-provider";
import { clientEnv } from "@/config/env/env";
import { getLandingMetadata } from "@/features/landing/api/landing.functions";
import { RootErrorComponent } from "@/features/landing/components/error/root-error";
import { meta } from "@/features/landing/components/metadata";
import { absolutePublicUrl } from "@/lib/public-url";

import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";

import "@fontsource-variable/anybody";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/geist";
import "@fontsource-variable/inter";

import appCss from "../styles.css?url";

export interface RouterContext {
	queryClient: QueryClient;
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`;

export const Route = createRootRouteWithContext<RouterContext>()({
	loader: () => getLandingMetadata(),
	head: ({ loaderData }) => {
		const siteUrl = absolutePublicUrl("/", clientEnv.VITE_SITE_URL);
		const defaultLinks = [
			{
				rel: "stylesheet",
				href: appCss,
			},
			{
				rel: "canonical",
				href: siteUrl,
			},
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/logo-dark.svg",
			},
		];

		if (!loaderData) {
			return {
				links: [...defaultLinks],
			};
		}

		const { page, og } = loaderData;
		const ogImage = (og.image as Image | null | undefined)?.url;

		return {
			links: [...defaultLinks],
			meta: meta({
				pageTitle: page.title,
				pageDescription: page.description,
				ogTitle: og.title,
				ogDescription: og.description,
				ogType: og.type,
				ogUrl: siteUrl,
				ogSiteName: og.site_name,
				ogImageUrl: absolutePublicUrl(
					ogImage || "/static-og.png",
					clientEnv.VITE_SITE_URL,
				),
			}),
		};
	},
	shellComponent: RootDocument,
	component: RootComponent,
	pendingComponent: PendingComponent,
	errorComponent: RootErrorComponent,
	notFoundComponent: NotFoundComponent,
});

function RootComponent() {
	return (
		<AppProvider>
			<Outlet />
		</AppProvider>
	);
}

function PendingComponent() {
	return (
		<div
			style={{
				minHeight: "100svh",
				width: "100svw",
				backgroundColor: "#ffce20",
			}}
		/>
	);
}

function NotFoundComponent() {
	return (
		<div className="flex h-svh w-svw items-center justify-center">
			<div className="border-muted-foreground/20 flex flex-col items-center justify-center gap-y-12 rounded-xl border p-8 shadow-md">
				<div className="flex max-w-xs flex-col gap-y-4">
					<h2 className="font-display text-3xl font-bold tracking-[-0.06em] text-red-800">
						Yea, can't found tha shi gng. 🥀
					</h2>
					<p className="text-muted-foreground text-sm">
						Sorry bud, we can't found that.
					</p>
				</div>
			</div>
		</div>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: needed for setting up theme init script */}
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<HeadContent />
			</head>
			<body className="bg-background text-foreground">
				{children}

				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
						TanStackQueryDevtools,
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
