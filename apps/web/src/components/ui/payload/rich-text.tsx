// biome-ignore lint/style/useImportType: noop
import type { DefaultTypedEditorState } from "@payloadcms/richtext-lexical";
import { RichText as PayloadRichText } from "@payloadcms/richtext-lexical/react";

interface RichTextRenderProps {
	data: DefaultTypedEditorState | null | undefined;
}

export const RichTextRender = ({ data }: RichTextRenderProps) => {
	if (!data) return null;

	return (
		<div className="rich-text">
			<PayloadRichText data={data} />
		</div>
	);
};
