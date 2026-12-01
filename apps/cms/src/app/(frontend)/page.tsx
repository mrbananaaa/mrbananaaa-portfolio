import "./styles.css";

export default async function HomePage() {
	return (
		<div className="bg-primary flex h-svh w-svw items-center justify-center">
			<div className="text-foreground selection:bg-foreground selection:text-primary text-8xl font-semibold tracking-[-0.06em]">
				Hi! and Welcome!
			</div>
		</div>
	);
}
