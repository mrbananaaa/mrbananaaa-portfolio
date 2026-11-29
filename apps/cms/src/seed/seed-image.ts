import fs from "node:fs/promises";
import path from "node:path";

import { type Image } from "@repo/types/payload-types";
import { type Payload } from "payload";

const SEED_IMAGE_DATA = [
	{
		fileName: "logo-dark.svg",
		alt: "mrbananaaa logo",
	},
	{
		fileName: "static-og.png",
		alt: "mrbananaaa portfolio websites og image",
	},
	{
		fileName: "highcall-epk-contact.png",
		alt: "highcall epk contact section",
	},
	{
		fileName: "highcall-epk-gallery.png",
		alt: "highcall epk gallery section",
	},
	{
		fileName: "highcall-epk-landing.png",
		alt: "highcall epk landing section",
	},
	{
		fileName: "highcall-epk-profile.png",
		alt: "highcall epk profile section",
	},
	{
		fileName: "portfolio-about.png",
		alt: "mrbananaaa portfolio about section",
	},
	{
		fileName: "portfolio-contact.png",
		alt: "mrbananaaa portfolio contact section",
	},
	{
		fileName: "portfolio-landing.png",
		alt: "mrbananaaa portfolio landing section",
	},
	{
		fileName: "portfolio-showcase.png",
		alt: "mrbananaaa portfolio showcase section",
	},
	{
		fileName: "portfolio-techstack.png",
		alt: "mrbananaaa portfolio techstack section",
	},
] as const;

type ImageDataKey = (typeof SEED_IMAGE_DATA)[number]["fileName"];

type ImageFileName = (typeof SEED_IMAGE_DATA)[number]["fileName"];

type SeedImageDataValue = { path: string; alt: string };

type SeedImageData = Record<ImageFileName, SeedImageDataValue>;

const resolveBasePath = async () => {
	const uploadDir = path.resolve(process.cwd(), "images");
	if (uploadDir !== "") {
		await fs.rm(uploadDir, { recursive: true, force: true });
		await fs.mkdir(uploadDir, { recursive: true });
	}

	return path.resolve(process.cwd(), "src/seed/seed-assets/images");
};

export const resolveSeedImage = async () => {
	const seedDirPath = await resolveBasePath();
	if (seedDirPath === "") return;

	const imagesData: Partial<SeedImageData> = {};

	for (const imageData of SEED_IMAGE_DATA) {
		const imgPath = path.resolve(
			process.cwd(),
			`${seedDirPath}/${imageData.fileName}`,
		);
		if (imgPath === "") return;

		imagesData[imageData.fileName] = {
			path: imgPath,
			alt: imageData.alt,
		};
	}

	return imagesData as SeedImageData;
};

export const createImage = async (
	payload: Payload,
	{ filePath, alt }: { filePath: string; alt: string },
) => {
	return payload.create({
		collection: "images",
		data: {
			alt,
		},
		filePath,
	});
};

export const seedImage = async (payload: Payload) => {
	const images = await resolveSeedImage();
	if (!images) {
		throw new Error("can't resolve seed images");
	}

	payload.logger.warn("Resetting Images collection via onInit...");

	await payload.delete({
		collection: "images",
		where: {
			id: {
				exists: true,
			},
		},
		overrideAccess: true,
	});

	type ImageData = Record<ImageDataKey, Image>;

	const imgData: Partial<ImageData> = {};

	for (const [key, value] of Object.entries(images) as [
		ImageDataKey,
		SeedImageDataValue,
	][]) {
		const img = await payload.create({
			collection: "images",
			data: {
				alt: value.alt,
			},
			filePath: value.path,
		});

		imgData[key] = img;
	}

	return imgData as ImageData;
};
