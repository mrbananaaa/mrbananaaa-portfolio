import { cn } from "cn";

interface Logo extends React.ComponentProps<"img"> {
	url?: string;
}

export const Logo = ({ className, url, ...props }: Logo) => {
	return (
		<img
			src={url ?? "/logo-dark.svg"}
			alt="mrbananaaa logo's"
			className={cn("object-cover select-none", className)}
			{...props}
		/>
	);
};
