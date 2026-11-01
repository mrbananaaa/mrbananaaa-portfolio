import { type NavlistProps } from "./types";

export const NavList = ({
	navItems,
	activeNav,
	onClick,
	onNavigate,
}: NavlistProps) => {
	return (
		<>
			{navItems.map(({ label, url }) => (
				<li key={`${label}-${url}`}>
					<a
						href={`${url}`}
						onClick={(e) => {
							onClick(e, url);
							onNavigate?.();
						}}
						className={`${url === activeNav ? "bg-primary text-foreground" : ""} transition-all duration-700`}
					>
						{label}
					</a>
				</li>
			))}
		</>
	);
};
