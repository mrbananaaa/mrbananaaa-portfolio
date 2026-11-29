import { cn } from "cn";
import type React from "react";

import myAvatar from "@/assets/mrbananaaa-avatar-brown.webp?url";

interface MrbananaaaAvatarProps extends React.ComponentProps<"div"> {}

export const MrbananaaaAvatar = ({
	className,
	...props
}: MrbananaaaAvatarProps) => {
	return (
		<div {...props} className={cn("", className)}>
			<img
				id="img-reveal"
				src={myAvatar}
				alt="mrbananaaa avatar"
				className="object-cover select-none"
			/>
		</div>
	);
};
