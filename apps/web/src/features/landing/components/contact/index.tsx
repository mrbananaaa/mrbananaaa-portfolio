import { ClientOnly } from "@tanstack/react-router";

import { HyperText } from "@/components/ui/hyper-text";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { NoiseTexture } from "@/components/ui/noise-texture";
import { RippleButton } from "@/components/ui/ripple-button";
import { SectionHeading } from "@/components/ui/typography";
import { useMediaQuery } from "@/hooks/use-media-query";

export interface ContactSectionProps {
	socialLinks: SocialLink[];
}

import { useLandingData } from "../../hooks/use-landing-data";
import { filterSocialLinks } from "../../lib/utils";
import { type SocialLink } from "../../types";
import { ContactList } from "./contact-list";

export const ContactSection = () => {
	const { liveData } = useLandingData();
	const isDesktop = useMediaQuery("(min-width: 768px)");

	const socialLinks = filterSocialLinks(liveData.data);

	const email = socialLinks.find((v) => v.label.toLowerCase() === "email");

	return (
		<div className="relative flex size-full items-center justify-center overflow-hidden rounded-xl px-4 md:px-0">
			<NoiseTexture
				octaves={4}
				frequency={0.75}
				slope={0.15}
				noiseOpacity={0.6}
			/>

			<div className="flex w-full flex-col items-center">
				<SectionHeading
					title="Let's Build Something Together."
					subtitle="If you’re working on systems that require clarity, reliability, or real-time architecture - let’s talk."
				/>

				<div className="flex flex-col items-center gap-y-6">
					<div className="font-display flex flex-col items-center justify-center gap-y-2 tracking-[-0.06em] md:flex-row md:gap-x-2 md:gap-y-0">
						{email && (
							<a href={email.url} target="_blank" rel="noopener">
								<RippleButton
									rippleColor="var(--color-b-primary)"
									className="border-foreground/20 bg-muted text-foreground hover:bg-muted/50 h-14 w-38 border-[0.1px] shadow-sm transition-colors duration-400"
								>
									<HyperText className="px-4 text-base font-semibold">
										Mail Me
									</HyperText>
								</RippleButton>
							</a>
						)}

						<a
							href="https://docs.google.com/document/d/1P_nigY5lZfwdQJV7QrG3JHV44l77eDNkZ092QuFNtco/edit?usp=sharing"
							target="_blank"
							rel="noopener"
						>
							<InteractiveHoverButton className="border-foreground/20 h-14 w-38 rounded-lg border-[0.1px] text-sm font-semibold shadow-sm">
								View Resume
							</InteractiveHoverButton>
						</a>
					</div>
				</div>

				<ClientOnly>
					{isDesktop && <ContactList socialLinks={socialLinks} />}
				</ClientOnly>
			</div>
		</div>
	);
};
