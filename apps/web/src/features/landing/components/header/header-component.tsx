import { type LandingPage } from "@repo/types/payload-types";
import { useEffect } from "react";

import { useMediaQuery } from "@/hooks/use-media-query";

import { useHashNavigation } from "../../hooks/use-hash-navigation";
import { HeaderLogo } from "./header-logo";
import { MobileNavigation } from "./mobile-navigation";
import { NavigationList } from "./navigation-list";

type HeaderDataType = LandingPage["header-layout"];

interface HeaderComponentProps {
	headerData: HeaderDataType;
}

export const HeaderComponent = ({ headerData }: HeaderComponentProps) => {
	const { navigate } = useHashNavigation();
	const isDesktop = useMediaQuery("(min-width: 768px)");

	useEffect(() => {
		const observerCallback: IntersectionObserverCallback = (entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					const sectionID = entry.target.id === "hero" ? "" : entry.target.id;

					navigate(sectionID);
				}
			});
		};

		const observer = new IntersectionObserver(observerCallback, {
			rootMargin: "-50% 0px -50% 0px",
			root: null,
			threshold: 0,
		});

		const sections = document.querySelectorAll("[data-nav-section]");
		sections.forEach((section) => {
			observer.observe(section);
		});

		return () => observer.disconnect();
	}, [navigate]);

	return (
		<nav className="flex items-center justify-between">
			<HeaderLogo logoData={headerData.logos} />

			<NavigationList
				className="font-display text-muted-foreground hidden cursor-default gap-6 text-base font-light tracking-tight md:flex"
				navItems={headerData.nav}
			/>

			{!isDesktop && <MobileNavigation navItems={headerData.nav} />}
		</nav>
	);
};
