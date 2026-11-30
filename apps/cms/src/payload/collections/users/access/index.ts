import { type User } from "@repo/types/payload-types";
import { type Access } from "payload";

export const checkRole = (allRoles: User["roles"] = [], user: User) => {
	if (!user) return false;

	if (
		allRoles?.some((role) => {
			return user.roles?.some((individualRole) => {
				return individualRole === role;
			});
		})
	) {
		return true;
	}

	return false;
};

export const anyone: Access = () => true;

export const user: Access = ({ req: { user } }) => {
	if (!user) return false;

	if (checkRole(["admin"], user)) {
		return true;
	}

	return {
		id: {
			equals: user.id,
		},
	};
};

export const admin: Access = ({ req: { user } }) => {
	if (!user) return false;

	return checkRole(["admin"], user);
};
