import { DEV_WORDS } from "@repo/constants";
import { useQuery } from "@tanstack/react-query";
// import { Badge } from "@repo/ui/components/badge";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dev/")({
	component: RouteComponent,
});

function RouteComponent() {
	const { data, isLoading } = useQuery({
		queryKey: ["media"],
		queryFn: async () => {
			return fetch("/cms/api/media").then((res) => res.json());
		},
	});

	return (
		<div className="flex min-h-svh w-svw items-center justify-center">
			<div className="flex min-w-1/3 flex-col gap-y-2 rounded-lg border border-white/50 p-4">
				<div className="text-lg font-medium">
					HMR message from @repo/constants:
				</div>

				<div className="max-w-sm text-sm text-slate-400">{DEV_WORDS}</div>

				<div>
					<div>Data from payload:</div>
					<p>{isLoading ? <span>Loading</span> : <span>{data}</span>}</p>
				</div>

				<div></div>

				<div></div>
			</div>
		</div>
	);
}
