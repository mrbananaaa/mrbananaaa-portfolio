import { cn } from "cn";

interface DetailSectionProps extends React.ComponentProps<"section"> {
	title: string;
	children: React.ReactNode;
}

export const DetailSection = ({
	title,
	children,
	className,
	...props
}: DetailSectionProps) => {
	return (
		<section {...props} className={cn("flex flex-col gap-y-3", className)}>
			<h2 className="font-display bg-primary w-fit text-2xl font-semibold tracking-[-0.06em]">
				{title}
			</h2>

			<div className="text-muted-foreground max-w-3xl leading-relaxed">
				{children}
			</div>
		</section>
	);
};
