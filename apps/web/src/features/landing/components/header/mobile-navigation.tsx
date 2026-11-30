import { useGSAP } from "@gsap/react";
import { type LandingPage } from "@repo/types/payload-types";
import { Sheet, SheetContent, SheetTrigger } from "@repo/ui/components/sheet";
import gsap from "gsap";
import { useRef, useState } from "react";

import { HamburgerButton } from "@/components/ui/hamburger-button";

import { NavigationList } from "./navigation-list";

type Navigations = LandingPage["header-layout"]["nav"];

interface MobileNavigationProps {
	navItems: Navigations;
}

const Logo = () => {
	const containerRef = useRef(null);
	const logoRef = useRef(null);

	useGSAP(
		() => {
			gsap.to(logoRef.current, {
				rotation: 360,
				duration: 4,
				ease: "none",
				repeat: -1,
				transformOrigin: "center center",
			});
		},
		{ scope: containerRef },
	);

	return (
		<div
			ref={containerRef}
			className="border-primary ml-4 flex size-10 items-center justify-center overflow-hidden rounded-full border"
		>
			<img
				ref={logoRef}
				src="/logo-dark.svg"
				alt="mrbananaaa-logo"
				className="size-8 object-cover"
			/>
		</div>
	);
};

export const MobileNavigation = ({ navItems }: MobileNavigationProps) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="md:hidden">
			<Sheet open={isOpen} onOpenChange={setIsOpen}>
				<SheetTrigger
					render={
						<HamburgerButton
							isOpen={isOpen}
							aria-label={isOpen ? "Close menu" : "Open menu"}
						/>
					}
				/>
				<SheetContent
					side="right"
					showCloseButton={false}
					className="bg-foreground/95 m-0 p-0 tracking-[-0.06em] data-[side=right]:max-h-svh data-[side=right]:w-[101svw]"
				>
					<div className="flex size-full flex-col py-2 pr-2 pl-3.5">
						<div className="text-transparent">w</div>

						<div className="flex justify-between pr-2">
							{isOpen ? <Logo /> : null}

							<HamburgerButton
								isOpen={isOpen}
								onClose={() => setIsOpen((prev) => !prev)}
							/>
						</div>

						<div className="no-scrollbar mt-20 flex-1 overflow-x-hidden overflow-y-scroll">
							<NavigationList
								navItems={navItems}
								onNavigate={() => {
									setIsOpen(false);
								}}
								className="flex w-full cursor-default flex-col items-start gap-6 gap-y-4 pt-12 pl-4 text-6xl font-semibold"
							/>
						</div>

						<div className="text-muted-foreground flex items-center justify-center">
							<span className="text-sm font-light">
								Made with love by @mrbananaaa
							</span>
						</div>
					</div>
				</SheetContent>
			</Sheet>
		</div>
	);
};
