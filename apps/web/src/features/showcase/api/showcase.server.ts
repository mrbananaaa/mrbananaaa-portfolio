import { sdk } from "@/lib/cms/sdk.server";

export async function findProject(slug: string) {
	const projects = await sdk.find({
		collection: "projects",
		where: {
			slug: {
				equals: slug,
			},
		},
		depth: 2,
		limit: 1,
	});

	return projects.docs[0] ?? null;
}
