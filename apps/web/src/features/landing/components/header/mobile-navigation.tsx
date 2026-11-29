import { type LandingPage } from "@repo/types/payload-types";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from "@repo/ui/components/sheet";
import { useState } from "react";

import { HamburgerButton } from "@/components/ui/hamburger-button";

import { NavigationList } from "./navigation-list";

type Navigations = LandingPage["header-layout"]["nav"];

interface MobileNavigationProps {
	navItems: Navigations;
}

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
					className="bg-background text-foreground p-6"
				>
					<SheetTitle className="sr-only">Site navigation</SheetTitle>
					<div className="flex justify-end">
						<SheetClose
							render={
								<HamburgerButton isOpen={isOpen} aria-label="Close menu" />
							}
						/>
					</div>
					<NavigationList
						navItems={navItems}
						onNavigate={() => setIsOpen(false)}
						className="font-display flex flex-col items-start gap-y-4 pt-12 text-4xl font-semibold"
					/>
				</SheetContent>
			</Sheet>
		</div>
	);
};
