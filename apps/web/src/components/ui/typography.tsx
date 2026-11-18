import { cn } from "@/lib/utils";

import { Reveal } from "./animation/reveal";

interface SectionHeadingProps extends React.ComponentProps<"div"> {
	title: string;
	subtitle?: string;
}

export const SectionHeading = ({
	title,
	subtitle,
	className,
	...props
}: SectionHeadingProps) => {
	return (
		<div {...props}>
			<Reveal
				className={cn(
					"mb-8 flex flex-col items-center gap-y-1 text-center md:mb-10 lg:mb-14",
					className,
				)}
			>
				<h2 className="section-title">{title}</h2>
				{subtitle && (
					<p className="section-subtitle max-w-md text-center">{subtitle}</p>
				)}
			</Reveal>
		</div>
	);
};

interface SidebarHeadingProps extends React.ComponentProps<"h2"> {
	children: React.ReactNode;
}

export const SidebarHeading = ({
	children,
	className,
	...props
}: SidebarHeadingProps) => {
	return (
		<Reveal>
			<h2
				{...props}
				className={cn(
					"font-display text-lg font-semibold tracking-[-0.04em]",
					className,
				)}
			>
				{children}
			</h2>
		</Reveal>
	);
};
