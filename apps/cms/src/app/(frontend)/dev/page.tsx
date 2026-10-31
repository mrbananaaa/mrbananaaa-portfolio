import { DEV_WORDS } from "@repo/constants";
import { notFound } from "next/navigation";

export default function DevIndexPage() {
	if (process.env.NODE_ENV !== "development") {
		notFound();
	}

	return (
		<div className="flex min-h-svh w-svw items-center justify-center">
			<div className="flex min-w-1/3 flex-col gap-y-2 rounded-lg border border-white/50 p-4">
				<div className="text-lg font-medium">
					HMR message from @repo/constants:
				</div>

				<div className="max-w-sm text-sm text-slate-400">{DEV_WORDS}</div>
			</div>
		</div>
	);
}
