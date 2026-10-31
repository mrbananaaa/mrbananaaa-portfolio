import { MoveUpRight } from "lucide-react";

import { CONTACT_LIST } from "@/config/constants";

export const ContactList = () => {
	return [...CONTACT_LIST].map(([title, url], _i) => (
		<a key={url} href={url} target="_blank" rel="noopener">
			<div className="group group flex items-center gap-x-4 bg-[linear-gradient(to_right,var(--b-foreground)_50%,transparent_50%)] bg-size-[200%_100%] bg-position-[100%_0%] px-2 py-0.5">
				<p className="transition-colors duration-400 group-hover:text-blue-900">
					{title}
				</p>
				<MoveUpRight className="size-4 transition-colors duration-400 group-hover:text-blue-900" />
			</div>
		</a>
	));
};
