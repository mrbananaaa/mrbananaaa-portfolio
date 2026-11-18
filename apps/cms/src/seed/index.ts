import fs from "node:fs/promises";
import path from "node:path";

import { type Payload } from "payload";

import { env } from "../env";

export const seed = async (payload: Payload) => {
	payload.logger.info("Seeding data...");

	payload.logger.info("Creating admin user...");
	// Default admin user
	const adminUser: {
		email: string;
		username: string;
		password: string;
		roles: ("user" | "admin")[];
	} = {
		email: env.PAYLOAD_ADMIN_EMAIL,
		username: env.PAYLOAD_ADMIN_USERNAME,
		password: env.PAYLOAD_ADMIN_PASSWORD,
		roles: ["admin", "user"],
	};

	const exist = await payload.find({
		collection: "users",
		where: {
			email: { equals: adminUser.email },
		},
	});

	if (exist.docs.length < 1) {
		await payload.create({
			collection: "users",
			data: {
				email: env.PAYLOAD_ADMIN_EMAIL,
				username: env.PAYLOAD_ADMIN_USERNAME,
				password: env.PAYLOAD_ADMIN_PASSWORD,
				roles: ["admin", "user"],
			},
		});
	}

	// Landing page globals
	payload.logger.info("Updating landing global...");

	// clean local images upload path
	const uploadDir = path.resolve(process.cwd(), "images");
	await fs.rm(uploadDir, { recursive: true, force: true });
	await fs.mkdir(uploadDir, { recursive: true });

	const imageSeedDir = path.resolve(process.cwd(), "src/seed/images");

	const logoImagePath = path.resolve(
		process.cwd(),
		`${imageSeedDir}/logo-dark.svg`,
	);

	const ogImagePath = path.resolve(
		process.cwd(),
		`${imageSeedDir}/static-og.png`,
	);

	const ogImage = await payload.create({
		collection: "images",
		data: {
			alt: "mrbananaaa websites social image",
		},
		filePath: ogImagePath,
	});

	const logoImage = await payload.create({
		collection: "images",
		data: {
			alt: "mrbananaaa logo",
		},
		filePath: logoImagePath,
	});

	await payload.updateGlobal({
		slug: "landing-page",
		data: {
			"header-layout": {
				logos: {
					type: "text",
					text: "mr. bananaaa",
					image: logoImage.id,
				},
				nav: [
					{
						type: "hash",
						label: "About",
						hash: "about",
					},
					{
						type: "hash",
						label: "Stack",
						hash: "stack",
					},
					{
						type: "hash",
						label: "Showcase",
						hash: "showcase",
					},
					{
						type: "hash",
						label: "Contact",
						hash: "contact",
					},
				],
			},
			"page-layout": {
				layouts: [
					{
						blockName: "HeroBlock",
						blockType: "hero",
						type: "marquee-hero",
						marqueetext: [
							{
								text: "Passionate Craftsmanship.",
							},
							{
								text: "Where Beauty Meets Simplicity.",
							},
						],
						withimage: true,
						image: logoImage.id,
					},
					{
						blockName: "AboutBlock",
						blockType: "about",
					},
					{
						blockName: "StackBlock",
						blockType: "techstack",
					},
					{
						blockName: "ShowcaseBlock",
						blockType: "showcase",
					},
					{
						blockName: "ContactBlock",
						blockType: "contact",
					},
				],
			},
			metadata: {
				page: {
					title: "Devyan Astagiri — Full-Stack Engineer | mrbananaaa",
					description:
						"Portfolio of Devyan Dewandaru Astagiri, also known as mrbananaaa, a self-taught full-stack engineer focused on scalable systems, APIs, and modern web applications",
				},
				og: {
					title: "Devyan Dewandaru Astagiri — Full-Stack Engineer",
					description:
						"Self-taught full-stack engineer focused on APIs, real-time systems, and scalable web applications.",
					type: "website",
					url: "https://dev.banana.com",
					site_name: "mrbananaaa",
					image: ogImage.id,
				},
			},
			"social-link": {
				links: [
					{
						label: "Github",
						url: "https://github.com/mrbananaaa",
					},
					{
						label: "Instagram",
						url: "https://www.instagram.com/mr.bananaaa69",
					},
					{
						label: "WhatsApp",
						url: "https://wa.me/message/NCWEAPJES7FVK1",
					},
					{
						label: "Threads",
						url: "https://www.threads.com/@mr.bananaaa69",
					},
					{
						label: "Email",
						url: "mailto:mailme.mrbananaaaid@gmail.com",
					},
				],
			},
		},
	});

	payload.logger.info("Seeding done.");
};
