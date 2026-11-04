import { DEV_WORDS } from "@repo/constants";
import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/dev/")({
	loader: async () => {
		const isDev = import.meta.env.DEV;

		if (!isDev) {
			throw notFound();
		}

		return {};
	},
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="flex min-h-svh w-svw items-center justify-center">
			<div className="flex min-w-1/3 flex-col gap-y-2 rounded-lg border border-white/50 p-4">
				<div className="text-lg font-medium">
					HMR message from @repo/constants:
				</div>

				<div className="max-w-sm text-sm text-slate-400">{DEV_WORDS}</div>

				<div>the docker compose dev working!</div>

				<div>not that fast but okay!</div>

				<div></div>
			</div>
		</div>
	);
}
