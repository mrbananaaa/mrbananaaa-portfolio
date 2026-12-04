import { type Image, type Project } from "@repo/types/payload-types";
import { cn } from "cn";
import { useState } from "react";

import { GridCell } from "@/components/ui/grid/grid-cell";
import { WebsiteThumbnail } from "@/components/ui/website-thumbnail";
import { isPopupulated } from "@/lib/cms";

type ProjectThumbnail = NonNullable<Project["metadata"]>["thumbnail"];

interface GallerySectionProps extends React.ComponentProps<"div"> {
	livePreviewUrl: string;
	livePreviewTitle: string;
	projectMediaImages: Image[];
	projectThumbnail: ProjectThumbnail;
}

export const GallerySection = ({
	livePreviewUrl,
	livePreviewTitle,
	projectMediaImages,
	projectThumbnail,
	className,
	...props
}: GallerySectionProps) => {
	const isLivePreviewAvailable = projectThumbnail?.type === "livepreview";

	const [mainSectionType, setMainSectionType] = useState<
		"livepreview" | "image"
	>(() => (isLivePreviewAvailable ? "livepreview" : "image"));

	const [currentImage, setCurrentImage] = useState<Image | null>(() =>
		isPopupulated<Image>(projectMediaImages[0]) ? projectMediaImages[0] : null,
	);

	return (
		<GridCell
			{...props}
			offset="both"
			className={cn("bg-foreground/5 rounded-xl", className)}
		>
			<figure className="flex h-full max-h-[60svh] items-center justify-center gap-x-4 overflow-y-hidden">
				<div className="bg-muted border-foreground/20 relative h-90 w-160 overflow-hidden rounded-xl border-[0.1px]">
					{isLivePreviewAvailable && mainSectionType === "livepreview" ? (
						<WebsiteThumbnail
							src={projectThumbnail["live-preview-link"] ?? livePreviewUrl}
							title={livePreviewTitle}
							width={640}
							height={360}
							baseWidth={1280}
							baseHeight={720}
							style={{ transform: `scale(${640 / 1280}, ${360 / 720})` }}
							className="absolute top-0 left-0 size-full origin-top-left"
						/>
					) : currentImage ? (
						<img
							src={currentImage.url ?? ""}
							alt={currentImage.alt}
							className="size-full object-cover"
						/>
					) : null}
				</div>

				{projectMediaImages.length !== 0 ? (
					<div className="flex h-full max-h-[55svh] max-w-[40%] flex-wrap justify-center gap-2 overflow-y-scroll p-2">
						{isLivePreviewAvailable && (
							<div
								className={`bg-muted-foreground/20 group flex h-13.5 w-24 cursor-pointer items-center justify-center overflow-hidden rounded-md lg:h-27 lg:w-48 ${mainSectionType === "livepreview" ? "border-primary border-2" : ""}`}
							>
								<button
									type="button"
									onClick={() => {
										setMainSectionType("livepreview");
										setCurrentImage(null);
									}}
									className="font-display cursor-pointer text-sm leading-[80%] font-bold tracking-[-0.06em] duration-300 group-hover:text-lg lg:text-xl group-hover:lg:text-2xl"
								>
									Live <br /> Preview
								</button>
							</div>
						)}

						{projectMediaImages.map(({ id, url, alt }, i) => {
							return (
								<button
									key={id}
									type="button"
									onClick={() => {
										if (!projectMediaImages[i]) return;

										setCurrentImage(projectMediaImages[i]);
										setMainSectionType("image");
									}}
									className={`group h-13.5 w-24 overflow-hidden rounded-md lg:h-27 lg:w-48 ${mainSectionType === "image" && currentImage === projectMediaImages[i] ? "border-primary border-2" : ""}`}
								>
									<img
										src={url ?? ""}
										alt={alt}
										className="size-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-105"
									/>
								</button>
							);
						})}
					</div>
				) : null}
			</figure>
		</GridCell>
	);
};
