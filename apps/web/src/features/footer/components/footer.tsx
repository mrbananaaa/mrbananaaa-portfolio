import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";

type SocialLink = {
	id: string;
	label: string;
	url: string;
};

export interface FooterSectionProps {
	socialLinks: SocialLink[];
}

export const FooterSection = ({ socialLinks }: FooterSectionProps) => {
	const year = new Date().getFullYear();

	return (
		<GridContainer id="footer" space="lg" className="px-10 py-14 lg:px-0">
			<GridCell>
				<div className="flex gap-x-8">
					<div className="flex flex-col gap-y-8">
						<h3 className="font-display text-primary selection:bg-primary selection:text-foreground text-lg font-medium">
							Connect
						</h3>
						<ul className="flex flex-col gap-y-1 text-lg transition-colors duration-300">
							{socialLinks.map(({ id, label, url }) => (
								<li
									key={id}
									className="selection:bg-primary selection:text-foreground hover:text-primary"
								>
									<a href={url} target="_blank" rel="noopener">
										{label}
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>
			</GridCell>

			<GridCell className="text-muted-foreground selection:bg-primary selection:text-foreground grid grid-cols-1 items-center gap-y-4 text-sm font-light tracking-tighter md:grid-cols-3 md:gap-y-0">
				<div className="justify-self-center md:justify-self-start">
					&copy; {year} mrbananaaa. All rights reserved.
				</div>

				<div className="place-self-center">
					<img src="/logo-dark.svg" alt="mrbananaaa-logo" className="size-8" />
				</div>

				<div className="justify-self-center md:justify-self-end">
					Privacy Policy. Terms of Use.
				</div>
			</GridCell>
		</GridContainer>
	);
};
