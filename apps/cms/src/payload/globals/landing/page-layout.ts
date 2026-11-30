import { type Field } from "payload";

import { About } from "./blocks/about-block";
import { Contact } from "./blocks/contact-block";
import { Hero } from "./blocks/hero-block";
import { Showcase } from "./blocks/showcase-block";
import { TechStack } from "./blocks/tech-stack-block";

export const PageLayoutFields: Field[] = [
	{
		type: "blocks",
		name: "layouts",
		blocks: [Hero, About, TechStack, Showcase, Contact],
	},
];
