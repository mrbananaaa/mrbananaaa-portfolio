export const HeaderSkeleton = () => {
	return (
		<nav className="flex items-center justify-between">
			<div className="h-10 w-30 animate-pulse rounded-md bg-gray-300" />

			<ul className="m-0 flex animate-pulse list-none items-center justify-end space-x-2 p-0">
				{Array.from({ length: 4 }, (_, index) => index).map((v) => (
					<li key={v} className="h-8 w-18 rounded-md bg-gray-300"></li>
				))}
			</ul>
		</nav>
	);
};
