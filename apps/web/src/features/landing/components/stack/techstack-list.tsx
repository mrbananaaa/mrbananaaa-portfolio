import { TECH_STACK } from "./constants";
import { technologies } from "./technologies";
import { type TechCategory } from "./types";

const TechIconList = ({ category }: { category: TechCategory }) => {
	const list = technologies.filter((t) => t.categories?.includes(category));

	return (
		<>
			{list.map(({ name, Icon, color, strokeColor }) => (
				<div
					key={name}
					style={{
						borderStyle: "solid",
						borderWidth: "0.1px",
						borderColor: `color-mix(in oklab, ${strokeColor ? strokeColor : "transparent"} 30%, transparent)`,
					}}
					className="bg-muted shadow-foreground/15 flex size-12 cursor-pointer items-center justify-center rounded-lg shadow-md"
				>
					<Icon
						color={color}
						style={{
							strokeWidth: "0.3px",
							stroke: `${strokeColor ? strokeColor : "transparent"}`,
						}}
						className="size-8"
					/>
				</div>
			))}
		</>
	);
};

export const TechStackList = () => {
	return (
		<>
			{TECH_STACK.map(({ title, subtitle, category }) => (
				<div
					key={title}
					className="carousel-item border-foreground/20 h-full w-[90%] rounded-xl border-[0.1px] bg-transparent p-4 md:w-1/2"
				>
					<div className="flex h-full flex-col justify-between">
						<div className="flex flex-col gap-y-1 md:max-w-3/4">
							<h3 className="sliding-bg-primary font-display w-fit text-2xl font-semibold tracking-[-0.06em]">
								{title}
							</h3>

							<span className="text-muted-foreground/90 text-sm font-medium tracking-[-0.06em]">
								{subtitle}
							</span>
						</div>

						<div className="flex h-[65%] overflow-hidden">
							<div className="no-scrollbar grid size-full grid-cols-[repeat(auto-fill,minmax(48px,1fr))] content-start items-start gap-2 overflow-y-scroll p-1 md:max-w-md">
								<TechIconList category={category} />
							</div>
						</div>
					</div>
				</div>
			))}
		</>
	);
};

export const IconList = () => {
	return (
		<>
			{technologies.map(({ name, color, strokeColor, Icon }) => {
				return (
					<div
						key={name}
						style={{
							borderStyle: "solid",
							borderWidth: "0.1px",
							borderColor: `color-mix(in oklab, ${strokeColor ? strokeColor : "transparent"} 30%, transparent)`,
						}}
						className="carousel-item bg-muted shadow-foreground/15 h-fit cursor-pointer rounded-lg p-1.5 shadow-md"
					>
						<Icon
							color={color}
							style={{
								strokeWidth: "0.3px",
								stroke: `${strokeColor ? strokeColor : "transparent"}`,
							}}
							className="size-8"
						/>
					</div>
				);
			})}
		</>
	);
};
