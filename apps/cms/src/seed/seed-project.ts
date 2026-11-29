import { type Project } from "@repo/types/payload-types";
import { type Payload } from "payload";

export type ProjectSeedKey = "portfolio" | "highcallepk";

export type ProjectSeedData = {
	metadata: Omit<NonNullable<Project["metadata"]>, "thumbnail">;
	hero: Project["hero"];
	media: Project["media"];
	slug: string;
	links: Project["links"];
	technologies: Project["technologies"];
};

export type ProjectSeed = Record<ProjectSeedKey, ProjectSeedData>;

export const PROJECT_SEED = ({
	portfolio,
	highcallepk,
}: Record<
	ProjectSeedKey,
	{
		images: NonNullable<Project["media"]>["images"];
		technologies: Project["technologies"];
	}
>): ProjectSeed => {
	return {
		portfolio: {
			metadata: {
				title: "portfolio",
				summary:
					"A self-directed portfolio project built with TanStack Start and Payload CMS, designed to present engineering work through a structured, content-managed experience.",
				status: "wip",
			},
			hero: {
				eyebrow: "Personal project",
				title: "A portfolio built as a living interface",
				description:
					"A self-directed portfolio project built with TanStack Start and Payload CMS, designed to present engineering work through a structured, content-managed experience.",
				"primary link": "https://mrbananaaa.vercel.app",
			},
			media: {
				images: portfolio.images,
			},
			slug: "portfolio",
			links: [
				{
					label: "Github",
					URL: "https://github.com/mrbananaaa/mrbananaaa-portfolio",
					type: "repository",
				},
				{
					label: "Site",
					URL: "https://mrbananaaa.vercel.app",
					type: "website",
				},
			],
			technologies: portfolio.technologies,
		},
		highcallepk: {
			metadata: {
				title: "higcall epk",
				summary:
					"A visual portfolio and booking-oriented website for Highcall, a DJ based in Blitar, Indonesia.",
				status: "finished",
			},
			hero: {
				eyebrow: "ARTIST PORTFOLIO · DJ / MUSIC",
				title: "Highcall — Turn Up the Sound. Feel the Moment.",
				description:
					"A digital home for Highcall, showcasing his musical identity, performance atmosphere, and booking availability through an expressive visual experience.",
				"primary link": "https://highcall.vercel.app/",
			},
			media: {
				images: highcallepk.images,
			},
			slug: "highcall-epk",
			links: [
				{
					label: "Github",
					URL: "https://github.com/mrbananaaa/highcall-payload",
					type: "repository",
				},
				{
					label: "Site",
					URL: "https://highcall.vercel.app",
					type: "website",
				},
			],
			technologies: highcallepk.technologies,
		},
	};
};

export const seedProject = async (
	payload: Payload,
	projectSeed: ProjectSeed,
): Promise<Record<ProjectSeedKey, Project>> => {
	let portfolioProject: Project;
	let highcallEpkProject: Project;

	try {
		for (const [_key, value] of Object.entries(projectSeed) as [
			ProjectSeedKey,
			ProjectSeedData,
		][]) {
			const { metadata, hero, media, slug, links, technologies } = value;

			// find
			const exist = await payload.find({
				collection: "projects",
				where: {
					slug: {
						equals: slug,
					},
				},
				limit: 1,
			});

			if (exist.docs.length < 1) {
				payload.logger.warn(`Project ${value.slug} not found! creating one...`);

				await payload.create({
					collection: "projects",
					data: {
						metadata: {
							title: metadata.title,
							summary: metadata.summary,
							status: metadata.status,
						},
						hero,
						media,
						slug,
						links,
						technologies,
					},
				});
			} else {
				payload.logger.warn(`Found project ${value.slug}! updating seed...`);

				await payload.update({
					collection: "projects",
					where: {
						slug: {
							equals: slug,
						},
					},
					data: {
						metadata: {
							title: metadata.title,
							summary: metadata.summary,
							status: metadata.status,
						},
						hero,
						media,
						slug,
						links,
						technologies,
					},
				});
			}
		}

		const ppDocs = await payload.find({
			collection: "projects",
			where: {
				slug: {
					equals: projectSeed.portfolio.slug,
				},
			},
			limit: 1,
		});
		portfolioProject = ppDocs.docs[0];

		const hepDocs = await payload.find({
			collection: "projects",
			where: {
				slug: {
					equals: projectSeed.highcallepk.slug,
				},
			},
			limit: 1,
		});
		highcallEpkProject = hepDocs.docs[0];
	} catch (e) {
		if (e instanceof Error) {
			throw new Error("failed to seed project:", e);
		}
		throw new Error("failed to seed project: unknown error");
	}

	return {
		portfolio: portfolioProject,
		highcallepk: highcallEpkProject,
	};
};
