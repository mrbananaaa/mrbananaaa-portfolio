import { type ErrorRouteComponent } from "@tanstack/react-router";

export const RootErrorComponent: ErrorRouteComponent = ({ error }) => {
	let errorMessage = "";

	if (error instanceof Error) {
		errorMessage =
			"Something are really really wrong happening on the server and my dumb ahh still trying to figuring out why, so please wait until this page work and comeback.";

		if (error.message === "Bad Gateway") {
			errorMessage = "Under Maintanance ⚠️";
			console.log(error);
		}
	} else {
		errorMessage =
			"Something are really really wrong happening on the server and my dumb ahh still trying to figuring out why, so please wait until this page work and comeback.";
	}

	return (
		<div className="bg-background flex h-svh w-svw items-center justify-center">
			<div className="font-display flex max-w-sm flex-col gap-y-2 rounded-lg border border-white/50 p-4 font-medium">
				{errorMessage}
			</div>
		</div>
	);
};
