import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MoveUpRight } from "lucide-react";
import { useRef } from "react";

import { type SocialLink } from "../../types";

interface ContactListProps {
	socialLinks: SocialLink[];
}

export const ContactList = ({ socialLinks }: ContactListProps) => {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const tlRef = useRef<gsap.core.Timeline[]>([]);

	const { contextSafe } = useGSAP(
		() => {
			const animatedElements = gsap.utils.toArray<HTMLDivElement>(
				".sliding-bg-primary",
			);

			tlRef.current = animatedElements.map((item) => {
				return gsap.timeline({ paused: true }).from(item, {
					backgroundPosition: "100% 0%",
					duration: 0.6,
					color: "var(--color-b-muted-foreground)",
					ease: "power1.out",
				});
			});
		},
		{ scope: containerRef },
	);

	// hover animation
	const handleMouseEnter = contextSafe((index: number) =>
		tlRef.current[index]?.play(),
	);
	const handleMouseLeave = contextSafe((index: number) =>
		tlRef.current[index]?.reverse(),
	);

	return (
		<div
			ref={containerRef}
			className="font-display text-foreground mt-30 hidden w-full max-w-3xl items-center justify-between font-bold tracking-[-0.06em] md:flex"
		>
			{socialLinks.slice(0, 5).map(({ id, label, url }, i) => (
				<a key={id} href={url} target="_blank" rel="noopener">
					{/* biome-ignore lint/a11y/noStaticElementInteractions: needed for hover animation */}
					<div
						onMouseEnter={() => handleMouseEnter(i)}
						onMouseLeave={() => handleMouseLeave(i)}
						className="sliding-bg-primary flex items-center gap-x-4 px-2 py-0.5"
					>
						<p className="">{label}</p>
						<MoveUpRight className="size-4" />
					</div>
				</a>
			))}
		</div>
	);
};
