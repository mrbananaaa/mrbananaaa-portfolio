import { useGSAP } from "@gsap/react";
import { type Image, type LandingPage } from "@repo/types/payload-types";
import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { useRef } from "react";

import { isPopupulated } from "@/lib/cms";

import { useHashNavigation } from "../../hooks/use-hash-navigation";

const TextLogo = ({ text = "mr. xander" }: { text?: string }) => {
	const logoContainerRef = useRef(null);

	useGSAP(
		() => {
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: logoContainerRef.current,
					start: "top+=80 top",
					end: "top+=180 top",
					scrub: true,
				},
			});

			tl.from(".sliding-bg", {
				backgroundPosition: "100% 0%",
				duration: 1,
				color: "var(--color-b-foreground)",
				ease: "power1.out",
			});
		},
		{ scope: logoContainerRef },
	);

	return (
		<div ref={logoContainerRef}>
			<div
				className="font-display text-primary sliding-bg max-w-30 text-xl leading-[80%] font-black tracking-[-0.06em] select-none md:text-2xl md:leading-[85%]"
				style={{
					WebkitTextStroke: "1px",
					WebkitTextStrokeColor:
						"rgba(from var(--color-b-foreground) r g b / 0.1)",
				}}
			>
				{text}
			</div>
		</div>
	);
};

const IconLogo = ({
	iconUrl = "/logo-dark.svg",
	alt = "mrbananaaa logo's",
}: {
	iconUrl?: string;
	alt?: string;
}) => {
	return <img src={iconUrl} alt={alt} className="size-10 object-cover" />;
};

type LogoData = LandingPage["header-layout"]["logos"];

interface HeaderLogoProps {
	logoData: LogoData;
}

export const HeaderLogo = ({ logoData: data }: HeaderLogoProps) => {
	const { navigateTo } = useHashNavigation();

	if (!isPopupulated<Image>(data.image)) {
		data.image = {
			url: "/logo-dark.svg",
			alt: "",
		} as Image;
	}

	const onClickHandler = (
		e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
		hash: string,
	) => {
		e.preventDefault();

		navigateTo(hash);
	};

	return (
		<Link to="/" onClick={(e) => onClickHandler(e, "#")}>
			{data.type === "text" ? (
				<TextLogo text={data.text ?? "mr. bananaaa"} />
			) : (
				<IconLogo iconUrl={data.image.url ?? "/logo-dark.svg"} />
			)}
		</Link>
	);
};
