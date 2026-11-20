import { type Project, type Technology } from "@repo/types/payload-types";
import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

import { SidebarHeading } from "@/components/ui/typography";
import { isPopupulated } from "@/lib/cms";

type Features = NonNullable<Project["content"]>["features"];
type Technologies = Project["technologies"];
type Links = Project["links"];
type Media = Project["media"];

interface SidebarSectionProps extends React.ComponentProps<"aside"> {
	features: Features;
	technologies: Technologies;
	links: Links;
	media: Media;
}

export const SidebarSection = ({
	features,
	technologies,
	links,
	media,
	className,
	...props
}: SidebarSectionProps) => {
	return (
		<aside {...props} className={cn("flex w-1/4 flex-col gap-y-10", className)}>
			<div className="flex flex-col gap-y-3">
				<SidebarHeading>Technology</SidebarHeading>

				<ul className="text-muted-foreground flex flex-wrap gap-2 text-sm">
					{technologies
						?.filter((v) => isPopupulated<Technology>(v))
						.map(({ id, name }) => (
							<li
								key={id}
								className="bg-muted border-foreground/20 rounded-full border-[0.1px] px-3 py-1"
							>
								{name}
							</li>
						))}
				</ul>
			</div>

			<div className="flex flex-col gap-y-3">
				<SidebarHeading>Links and Media</SidebarHeading>

				<ul className="flex flex-col gap-y-2 pl-2 text-sm font-medium tracking-[-0.04em] capitalize">
					{links?.map(({ id, label, URL }) => (
						<li
							key={id}
							className="flex w-fit cursor-pointer items-center gap-x-1.5 text-sky-700"
						>
							{"- "}
							<a
								href={URL ?? ""}
								target="_blank"
								rel="noopener"
								className="underline-offset-4 hover:underline"
							>
								{label}
							</a>
							<ArrowUpRight aria-hidden="true" size={12} />
						</li>
					))}
				</ul>
			</div>
		</aside>
	);
};
