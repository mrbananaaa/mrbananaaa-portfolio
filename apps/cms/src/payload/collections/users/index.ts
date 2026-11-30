import { type CollectionConfig } from "payload";

import { isProd } from "@/config/env";

import { admin, checkRole, user } from "./access";
import { protectRoles } from "./hooks";

export const Users: CollectionConfig = {
	slug: "users",
	auth: {
		loginWithUsername: {
			allowEmailLogin: true,
			requireEmail: true,
			requireUsername: true,
		},
	},
	admin: {
		useAsTitle: "username",
	},
	access: {
		admin: ({ req: { user } }) => {
			if (!user) return false;

			return checkRole(["admin"], user);
		},
		create: admin,
		read: user,
		update: user,
		delete: admin,
	},
	fields: [
		{
			name: "username",
			type: "text",
			required: true,
		},
		{
			name: "email",
			type: "email",
			required: true,
		},
		{
			name: "password",
			type: "text",
			hidden: true,
			access: {},
		},
		{
			name: "roles",
			type: "select",
			hasMany: true,
			saveToJWT: true,
			options: [
				{ label: "Admin", value: "admin" },
				{ label: "User", value: "user" },
			],
			access: {
				update: ({ req: { user } }) => {
					if (!user) return false;

					return checkRole(["admin"], user);
				},
			},
		},
	],
	hooks: {
		beforeChange: [...(isProd ? [protectRoles] : [])],
	},
};
