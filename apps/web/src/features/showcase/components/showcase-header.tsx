import { type Project } from "@repo/types/payload-types";
import { Link } from "@tanstack/react-router";
import { cn } from "cn";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";

interface ShowcaseHeaderProps extends React.ComponentProps<"nav"> {
	links: Project["links"];
	isScrolled: boolean;
}

export const ShowcaseHeader = ({
	links,
	isScrolled,
	className,
	...props
}: ShowcaseHeaderProps) => {
	return (
		<GridContainer>
			<GridCell offset="both" className="px-4 py-12">
				<nav
					{...props}
					className={cn("flex items-center justify-between", className)}
				>
					<Link
						to="/"
						hash="showcase"
						hashScrollIntoView={{ behavior: "smooth", block: "start" }}
						className="text-muted-foreground hover:text-foreground inline-flex w-fit items-center gap-x-2 text-sm transition-colors"
					>
						<ArrowLeft aria-hidden="true" size={16} />
						Back to selected work
					</Link>

					<ul className="flex items-center gap-x-2 text-sm tracking-tighter">
						{links?.map(({ id, label, URL }) => (
							<li
								key={id}
								className="flex w-fit cursor-pointer items-center gap-x-1 text-sky-700"
							>
								<a href={URL ?? ""} target="_blank" rel="noopener">
									<span
										className={`${isScrolled ? "underline underline-offset-4" : "no-underline"}`}
									>
										{label}
									</span>
								</a>

								<ArrowUpRight
									aria-hidden="true"
									size={12}
									className={`transition-all duration-300 ${isScrolled ? "opacity-100" : "opacity-0"}`}
								/>
							</li>
						))}
					</ul>
				</nav>
			</GridCell>
		</GridContainer>
	);
};
