// biome-ignore lint/style/useImportType: noop
import type { DefaultTypedEditorState } from "@payloadcms/richtext-lexical";
import { RichText as PayloadRichText } from "@payloadcms/richtext-lexical/react";
import { cn } from "cn";

interface RichTextRenderProps extends React.ComponentProps<"div"> {
	data: DefaultTypedEditorState | null | undefined;
}

export const RichTextRender = ({
	data,
	className,
	...props
}: RichTextRenderProps) => {
	if (!data) return null;

	return (
		<div
			{...props}
			className={cn(
				"prose text-muted-foreground marker:text-slate-400",
				className,
			)}
		>
			<PayloadRichText data={data} />
		</div>
	);
};
