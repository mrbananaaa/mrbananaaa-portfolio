import { useCallback, useState } from "react";

import { ScrollProvider } from "@/components/providers/scroll-provider";
import { LandingAnimation } from "@/components/ui/landing-animation";
import { clientEnv } from "@/config/env/env";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";

import { LandingHeader } from "./header";

export interface LandingPageLayoutProps extends React.ComponentProps<"div"> {
	children: React.ReactNode;
	footerSlot?: React.ReactNode;
}

const StickyHeader = () => {
	const isScrolled = useScrolled(80);

	return (
		<header
			className={cn(
				"fixed top-0 z-60 w-full transition-[box-shadow,backdrop-filter] duration-300",
				isScrolled
					? "bg-background/70 shadow-sm backdrop-blur-lg"
					: "bg-transparent backdrop-blur-none",
			)}
		>
			<LandingHeader />
		</header>
	);
};

export const LandingPageLayout = ({
	children,
	footerSlot,
	className,
	...props
}: LandingPageLayoutProps) => {
	const [isLoading, setIsLoading] = useState(true);
	const handleAnimationFinish = useCallback(() => setIsLoading(false), []);

	return (
		<>
			{isLoading && <LandingAnimation onFinish={handleAnimationFinish} />}

			<div
				{...props}
				className={cn(
					`${clientEnv.NODE_ENV !== "production" ? "debug-screens" : ""} relative z-10 flex min-h-svh flex-col`,
				)}
			>
				<StickyHeader />

				<ScrollProvider>
					<main className="relative flex-1 py-28">{children}</main>
				</ScrollProvider>

				<footer className="bg-foreground text-background w-full">
					{footerSlot}
				</footer>
			</div>
		</>
	);
};
