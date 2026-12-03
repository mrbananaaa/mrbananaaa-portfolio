import { cn } from "cn";
import { useCallback, useEffect, useState } from "react";

interface RandomHintProps extends React.ComponentProps<"div"> {
	hints: string[];
	intervalMs?: number;
	prefix?: string;
	pauseOnHover?: boolean;
}

export const RandomHint = ({
	hints,
	intervalMs = 4000,
	prefix = "💡 Tip:",
	pauseOnHover = true,
	className,
	...props
}: RandomHintProps) => {
	const [isPaused, setIsPaused] = useState(false);

	const getNextHint = useCallback(
		(currentHint?: string): string => {
			if (hints.length === 0) return "";
			if (hints.length === 1) return hints[0] ?? "";

			const available = hints.filter((h) => h !== currentHint);
			const randomIndex = Math.floor(Math.random() * available.length);
			return available[randomIndex] ?? "";
		},
		[hints],
	);

	const [currentHint, setCurrentHint] = useState(() => getNextHint());
	useEffect(() => {
		setCurrentHint((prev) => (hints.includes(prev) ? prev : getNextHint()));
	}, [hints, getNextHint]);

	useEffect(() => {
		if (hints.length <= 1 || isPaused) return;

		const timer = setInterval(() => {
			setCurrentHint((prev) => getNextHint(prev));
		}, intervalMs);

		return () => clearInterval(timer);
	}, [hints.length, intervalMs, isPaused, getNextHint]);

	if (hints.length === 0) return null;

	return (
		<div
			{...props}
			onMouseEnter={() => pauseOnHover && setIsPaused(true)}
			onMouseLeave={() => pauseOnHover && setIsPaused(false)}
			role="status"
			aria-live="polite"
			className={cn(
				"text-muted-foreground mt-2 box-content flex items-center justify-center gap-x-1 text-center text-xs leading-[80%] tracking-[-0.06em] select-none",
				className,
			)}
		>
			{prefix && <strong className="bg-muted p-1">{prefix} </strong>}
			<span className="bg-muted p-1">{currentHint}</span>
		</div>
	);
};
