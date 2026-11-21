export const ErrorComponent = ({
	error,
	reset,
}: {
	error: unknown;
	reset?: () => void;
}) => {
	console.log("error on showcase $slug", error);
	return (
		<div className="flex h-svh w-screen items-center justify-center">
			<div className="border-muted-foreground/20 flex flex-col items-center justify-center gap-y-12 rounded-xl border p-8 shadow-md">
				<div className="flex max-w-xs flex-col gap-y-4">
					<h2 className="font-display text-3xl font-bold tracking-[-0.06em] text-red-800">
						Something went wrong unfortunately.
					</h2>
					<p className="text-muted-foreground text-sm">
						Error happened sometimes please be patient we're human too (hehe),
						we're allerting whoever maintaining the page. Just comeback soon and
						wish the page recovered <span className="font-black">XD</span>
					</p>
				</div>

				<button
					type="button"
					onClick={() => {
						reset?.();
					}}
					className="w-fit cursor-pointer self-end rounded-lg bg-red-600 px-3 py-2.5 text-center text-sm font-semibold text-red-200 transition-colors duration-300 hover:bg-red-500"
				>
					Reload The Page
				</button>
			</div>
		</div>
	);
};
