import { type Technology } from "@repo/types/payload-types";
import { type Payload } from "payload";

const TECHNOLOGIES = [
	"Tanstack Start",
	"Tanstack Query",
	"Tanstack Router",
	"Payload CMS",
	"NextJS",
	"React",
	"Typescript",
	"Tailwind CSS",
	"GSAP",
	"PostgreSQL",
	"Cloudflare R2",
	"Resend",
] as const;

type TechRecord = Record<(typeof TECHNOLOGIES)[number], Technology>;

type PartialTechRecord = Partial<TechRecord>;

export const seedTechnologies = async (payload: Payload) => {
	payload.logger.warn("Resetting Technologies collection via onInit...");

	await payload.delete({
		collection: "technologies",
		where: {
			id: {
				exists: true,
			},
		},
		overrideAccess: true,
	});

	const tr: PartialTechRecord = {};

	for (const name of TECHNOLOGIES) {
		const t = await payload.create({
			collection: "technologies",
			data: {
				name,
			},
		});

		tr[name] = t;
	}

	return tr as TechRecord;
};
