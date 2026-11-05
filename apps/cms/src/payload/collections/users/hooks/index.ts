import { type User } from "@repo/types/payload-types";
import { type CollectionBeforeChangeHook } from "payload";

type UserRole = NonNullable<User["roles"]>[number];

export const protectRoles: CollectionBeforeChangeHook<User> = ({
	req,
	data,
}) => {
	const isAdmin = req.user?.roles?.includes("admin");

	if (!isAdmin) {
		data.roles = ["user"];
		return data;
	}

	const userRoles = new Set<UserRole>(data.roles || []);
	userRoles.add("user");

	data.roles = Array.from(userRoles);

	return data;
};
