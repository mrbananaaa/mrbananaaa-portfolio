export const landingPageKey = {
	all: ["landing"] as const,
	seo: () => [...landingPageKey.all, "seo"] as const,
	metadata: () => [...landingPageKey.all, "metadata"] as const,
	header: () => [...landingPageKey.all, "header"] as const,
};
