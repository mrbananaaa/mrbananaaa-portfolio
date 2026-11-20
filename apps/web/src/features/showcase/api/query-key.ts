export const showcaseKey = {
	all: ["showcases"] as const,
	details: () => [...showcaseKey.all, "detail"] as const,
	detail: (slug: string) => [...showcaseKey.details(), slug] as const,
};
