import { useNavigate } from "@tanstack/react-router";

import { useScrollTo } from "@/hooks/use-scroll-to";

export const useHashNavigation = () => {
	const { scrollTo } = useScrollTo();
	const usenavigate = useNavigate();

	const navigate = (hash: string) =>
		usenavigate({
			hash,
			hashScrollIntoView: false,
			replace: false,
			resetScroll: false,
		});

	const navigateTo = (hash: string) => {
		const target = hash === "#" ? "" : hash;

		scrollTo(`#${target}`);
		navigate(target);
	};

	return {
		scrollTo,
		navigate,
		navigateTo,
	};
};
