import { SiGithub } from "@icons-pack/react-simple-icons";
import {
	type Image,
	type Project,
	type Technology,
} from "@repo/types/payload-types";
import { cn } from "cn";
import { ArrowUpRight, Globe } from "lucide-react";

import { SidebarHeading } from "@/components/ui/typography";
import { isPopupulated } from "@/lib/cms";

type Features = NonNullable<Project["content"]>["features"];
type Technologies = Project["technologies"];
type Links = Project["links"];
type Media = Project["media"];

const LinkLogo = ({ linkType }: { linkType: string }) => {
	switch (linkType) {
		case "repository":
			return <SiGithub />;
		default:
			return <Globe />;
	}
};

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
	const projectMediaImages =
		media?.images?.filter((v) => isPopupulated<Image>(v)) ?? [];

	return (
		<aside
			{...props}
			className={cn("flex flex-col gap-y-10 md:w-1/4", className)}
		>
			<div className="flex flex-col gap-y-6">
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

			<div className="flex flex-col gap-y-6">
				<SidebarHeading>Features</SidebarHeading>

				<ul className="flex flex-col gap-y-4 pl-2">
					{features?.map(({ id, title, description }) => (
						<li key={id} className="flex flex-col gap-y-2">
							<h4 className="font-display bg-muted w-fit text-base font-semibold tracking-[-0.04em] capitalize">
								{title}
							</h4>

							<span className="text-muted-foreground text-sm font-medium">
								{description}
							</span>
						</li>
					))}
				</ul>
			</div>

			<div className="flex flex-col gap-y-6">
				<SidebarHeading>Links and Media</SidebarHeading>

				<ul className="flex flex-col gap-y-2 pl-2 text-sm font-medium tracking-[-0.04em] capitalize">
					{links?.map(({ id, label, URL, type }) => (
						<li
							key={id}
							className="flex w-fit cursor-pointer items-center gap-x-1.5 text-sky-700"
						>
							{"- "}
							<div className="flex size-4 items-center justify-center overflow-hidden">
								<LinkLogo linkType={type ?? "website"} />
							</div>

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

				<ul className="flex flex-col gap-y-2 pl-2 text-sm font-medium tracking-[-0.04em]">
					{projectMediaImages.slice(0, 3).map(({ id, url, alt }) => (
						<li key={id}>
							<div className="border-muted-foreground/20 w-full overflow-hidden rounded-md border shadow-sm">
								<img
									src={url ?? ""}
									alt={alt}
									className="size-full object-cover"
								/>
							</div>
						</li>
					))}

					{projectMediaImages.length > 3 ? (
						<span className="text-muted-foreground cursor-default pl-1 text-sm">
							See more on top
						</span>
					) : null}
				</ul>
			</div>
		</aside>
	);
};
