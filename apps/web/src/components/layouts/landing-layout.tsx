import { useCallback, useState } from "react";

import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";

import { ScrollProvider } from "../providers/scroll-provider";
import { LandingAnimation } from "../ui/landing-animation";
import FooterSection from "./footer";
import LandingHeader from "./landing-header";

interface BaseLayoutProps extends React.ComponentProps<"div"> {
	children: React.ReactNode;
}

const IS_DEV = import.meta.env.DEV;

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

const LandingLayout = ({ children, className, ...props }: BaseLayoutProps) => {
	const [isLoading, setIsLoading] = useState(true);
	const handleAnimationFinish = useCallback(() => setIsLoading(false), []);

	return (
		<>
			{isLoading && <LandingAnimation onFinish={handleAnimationFinish} />}

			<div
				{...props}
				className={cn(
					`${IS_DEV ? "debug-screens" : ""} relative z-10 flex min-h-dvh w-full flex-col`,
					className,
				)}
			>
				<StickyHeader />

				<ScrollProvider>
					<div id="smooth-wrapper">
						<div id="smooth-content">
							<main className="relative flex-1 py-28">{children}</main>

							<footer className="bg-foreground text-background w-full">
								<FooterSection />
							</footer>
						</div>
					</div>
				</ScrollProvider>

				{/* <GridVisualizer /> */}
			</div>
		</>
	);
};

export default LandingLayout;
