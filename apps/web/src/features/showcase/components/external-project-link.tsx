import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

interface ExternalProjectLinkProps extends React.ComponentProps<"a"> {
	children: React.ReactNode;
}

// TODO: add sum animation
export const ExternalProjectLink = ({
	children,
	className,
	...props
}: ExternalProjectLinkProps) => {
	return (
		<a
			{...props}
			target="_blank"
			rel="noopener"
			className={cn(
				"text-primary inline-flex w-fit items-center gap-x-2 text-sm font-medium underline-offset-4 hover:underline",
				className,
			)}
		>
			{children}
			<ArrowUpRight aria-hidden="true" size={16} />
		</a>
	);
};
