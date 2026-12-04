import { type Project } from "@repo/types/payload-types";
import { cn } from "cn";

import { ExternalProjectLink } from "./external-project-link";

type HeroData = Project["hero"];

interface HeroSectionProps extends React.ComponentProps<"div"> {
	heroData: HeroData;
}

export const HeroSection = ({
	heroData,
	className,
	...props
}: HeroSectionProps) => {
	return (
		<div
			{...props}
			className={cn("flex max-w-4xl flex-col gap-y-5", className)}
		>
			<p className="text-muted-foreground font-mono text-xs tracking-[0.2em] uppercase">
				{heroData?.eyebrow ?? null}
			</p>

			<h1 className="font-display text-5xl leading-[110%] font-semibold tracking-[-0.06em] md:text-7xl">
				{heroData?.title ?? null}
			</h1>

			<p className="text-muted-foreground max-w-3xl text-lg leading-relaxed md:text-xl">
				{heroData?.description ?? null}
			</p>

			{heroData?.["primary link"] ? (
				<ExternalProjectLink href={heroData["primary link"]}>
					Visit the live project
				</ExternalProjectLink>
			) : null}
		</div>
	);
};
