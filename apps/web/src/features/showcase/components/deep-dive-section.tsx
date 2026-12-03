import { type Project } from "@repo/types/payload-types";
import { Button } from "@repo/ui/components/button";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@repo/ui/components/collapsible";
import { ChevronDownIcon } from "lucide-react";

import { RichTextRender } from "@/components/ui/payload/rich-text";

type DeepDiveItems = NonNullable<Project["content"]>["detail"];

interface DeepDiveSectionProps extends React.ComponentProps<"div"> {
	deepDiveItems: DeepDiveItems;
}

export const DeepDiveSection = ({ deepDiveItems }: DeepDiveSectionProps) => {
	return (
		<section className="flex flex-col">
			<div className="flex flex-col gap-y-10">
				<h2 className="font-display bg-primary w-fit text-2xl font-semibold tracking-[-0.06em]">
					Deep Dive
				</h2>

				<ul className="flex flex-col gap-y-4">
					{deepDiveItems
						? deepDiveItems.map(({ id, title, content }, i) => (
								<li key={id} className="md:max-w-2xl">
									<Collapsible
										className="data-open:bg-background rounded-md"
										defaultOpen
									>
										<CollapsibleTrigger
											className="bg-background cursor-pointer"
											render={
												<Button
													variant="ghost"
													className="border-foreground/20 w-full px-4 py-6 shadow-md"
												>
													<h3 className="font-display text-lg font-semibold tracking-[-0.06em]">
														0{i + 1} -{" "}
														<span className="text-gray-800">{title ?? ""}</span>
													</h3>
													<ChevronDownIcon className="ml-auto group-data-panel-open/button:rotate-180" />
												</Button>
											}
										/>

										<CollapsibleContent className="flex cursor-default flex-col items-start gap-2 p-2.5 pt-0 text-sm">
											<RichTextRender data={content} />
										</CollapsibleContent>
									</Collapsible>
								</li>
							))
						: null}
				</ul>
			</div>
		</section>
	);
};
