import { useGSAP } from "@gsap/react";
import { type LandingPage } from "@repo/types/payload-types";
import { Link } from "@tanstack/react-router";
import { cn } from "cn";
import gsap from "gsap";
import { useRef } from "react";

import { useHashNavigation } from "../../hooks/use-hash-navigation";

type Navigations = LandingPage["header-layout"]["nav"];
type NavItem = NonNullable<Navigations>[number];

interface NavigationListProps extends React.ComponentProps<"ul"> {
	navItems: Navigations;
	onNavigate?: () => void;
}

// Separate tiny wrapper so `isActive` is a real prop (not a render-prop hook violation)
interface NavLabelProps {
	ref: React.RefObject<HTMLSpanElement | null>;
	label: string;
	isActive: boolean;
	timeline: React.RefObject<gsap.core.Timeline | null>;
}

const NavLabel = ({ ref, label, isActive, timeline }: NavLabelProps) => {
	useGSAP(
		() => {
			if (!timeline.current) return;
			isActive ? timeline.current.play() : timeline.current.reverse();
		},
		{ dependencies: [isActive] },
	);

	return (
		<span ref={ref} className="sliding-bg text-primary hover:text-primary">
			{label}
		</span>
	);
};

interface NavigationItemProps {
	item: NavItem;
	onNavigate: (
		e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
		hash: string,
	) => void;
}

const NavigationItem = ({ item, onNavigate }: NavigationItemProps) => {
	const itemRef = useRef<HTMLSpanElement | null>(null);
	const tlRef = useRef<gsap.core.Timeline | null>(null);

	// 1. Create a lightweight timeline for just THIS item
	useGSAP(
		() => {
			if (!itemRef.current) return;

			tlRef.current = gsap.timeline({ paused: true }).from(itemRef.current, {
				backgroundPosition: "100% 0%",
				color: "var(--color-b-muted-foreground)",
				duration: 0.6,
				ease: "power1.out",
			});
		},
		{ scope: itemRef },
	);

	return (
		<li>
			<Link
				to="/"
				hash={`${item.hash}`}
				onClick={(e) => onNavigate(e, `${item.hash}`)}
				activeOptions={{
					includeHash: true,
					exact: true,
				}}
			>
				{({ isActive }) => (
					<NavLabel
						ref={itemRef}
						label={item.label}
						isActive={isActive}
						timeline={tlRef}
					/>
				)}
			</Link>
		</li>
	);
};

export const NavigationList = ({
	navItems,
	className,
	onNavigate,
	...props
}: NavigationListProps) => {
	const { navigateTo } = useHashNavigation();

	const onClickHandler = (
		e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
		hash: string,
	) => {
		e.preventDefault();
		navigateTo(hash);
		onNavigate?.();
	};

	return (
		<ul {...props} className={cn("", className)}>
			{navItems?.map((item) => (
				<NavigationItem key={item.id} item={item} onNavigate={onClickHandler} />
			))}
		</ul>
	);
};
