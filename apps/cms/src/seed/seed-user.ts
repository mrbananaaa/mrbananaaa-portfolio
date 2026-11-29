import { type Payload } from "payload";

import { serverEnv } from "@/config/env";

export const seedUser = async (payload: Payload) => {
	payload.logger.info("Creating admin user...");

	const adminUser: {
		email: string;
		username: string;
		password: string;
		roles: ("user" | "admin")[];
	} = {
		email: serverEnv.PAYLOAD_ADMIN_EMAIL,
		username: serverEnv.PAYLOAD_ADMIN_USERNAME,
		password: serverEnv.PAYLOAD_ADMIN_PASSWORD,
		roles: ["admin", "user"],
	};

	const exist = await payload.find({
		collection: "users",
		where: {
			email: { equals: adminUser.email },
		},
	});

	if (exist.docs.length < 1) {
		payload.logger.info("No user found, creating admin user...");

		await payload.create({
			collection: "users",
			data: adminUser,
		});
	}
};
