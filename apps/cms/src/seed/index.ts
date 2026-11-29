import { type Project } from "@repo/types/payload-types";
import { type Payload } from "payload";

import { seedImage } from "./seed-image";
import {
	SOCIAL_LINKS,
	seedHeaderLayout,
	seedMetadata,
	seedPageLayout,
} from "./seed-landing-page-globals";
import { PROJECT_SEED, seedProject } from "./seed-project";
import { seedTechnologies } from "./seed-technologies";
import { seedUser } from "./seed-user";

export const seed = async (payload: Payload) => {
	payload.logger.info("Seeding data...");

	payload.logger.info("Seeding Users collection...");
	await seedUser(payload);

	// seeding image
	payload.logger.info("Seeding Images collection...");
	const images = await seedImage(payload);

	// seeding technologies
	payload.logger.info("Seeding Technologies collection...");
	const techs = await seedTechnologies(payload);

	// seeding project
	payload.logger.info("Seeding Project collection...");

	let portfolioProject: Project;
	let highcallEpkProject: Project;

	const projectSeed = PROJECT_SEED({
		portfolio: {
			images: [
				images["portfolio-about.png"],
				images["portfolio-contact.png"],
				images["portfolio-landing.png"],
				images["portfolio-showcase.png"],
				images["portfolio-techstack.png"],
			],
			technologies: [
				techs["Tanstack Start"],
				techs["Tanstack Router"],
				techs["Tanstack Query"],
				techs["Payload CMS"],
				techs.React,
				techs.Typescript,
				techs["Tailwind CSS"],
				techs.GSAP,
				techs.PostgreSQL,
				techs["Cloudflare R2"],
				techs.Resend,
			],
		},
		highcallepk: {
			images: [
				images["highcall-epk-contact.png"],
				images["highcall-epk-gallery.png"],
				images["highcall-epk-landing.png"],
				images["highcall-epk-profile.png"],
			],
			technologies: [
				techs.NextJS,
				techs["Payload CMS"],
				techs.React,
				techs.Typescript,
				techs["Tailwind CSS"],
				techs.GSAP,
				techs.PostgreSQL,
				techs["Cloudflare R2"],
				techs.Resend,
			],
		},
	});

	try {
		const { portfolio, highcallepk } = await seedProject(payload, projectSeed);
		portfolioProject = portfolio;
		highcallEpkProject = highcallepk;
	} catch (e) {
		if (e instanceof Error) {
			throw new Error("failed to seed Project collection:", e);
		}
		throw new Error("failed to seed Project collection: unknown error");
	}

	// Landing page globals
	payload.logger.info("Updating landing global...");

	await payload.updateGlobal({
		slug: "landing-page",
		data: {
			"header-layout": seedHeaderLayout(images["logo-dark.svg"]),
			"page-layout": seedPageLayout({
				heroImage: images["logo-dark.svg"],
				showcases: [portfolioProject, highcallEpkProject],
			}),
			metadata: seedMetadata(images["static-og.png"]),
			"social-link": {
				links: SOCIAL_LINKS,
			},
		},
	});

	payload.logger.info("Seeding done.");
};
