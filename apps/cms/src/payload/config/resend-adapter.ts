import { resendAdapter } from "@payloadcms/email-resend";

interface EmailAdapterConfigParams {
	defaultFromAddress: string;
	defaultFromName: string;
	apiKey: string;
}

export const emailAdapterConfig = ({
	defaultFromAddress,
	defaultFromName,
	apiKey,
}: EmailAdapterConfigParams) =>
	resendAdapter({
		defaultFromAddress,
		defaultFromName,
		apiKey,
	});
