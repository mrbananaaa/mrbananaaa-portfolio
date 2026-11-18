import { Suspense, lazy } from "react";

interface LazyOptions {
	fallback?: React.ReactNode;
	retries?: number;
	retryDelay?: number;
	name?: string;
}

// biome-ignore lint/suspicious/noExplicitAny: need to be any
interface LazyShellProps<T extends React.ComponentType<any>> {
	LazyComponent: React.LazyExoticComponent<T>;
	fallback: React.ReactNode;
	componentProps: React.ComponentProps<T>;
}

// biome-ignore lint/suspicious/noExplicitAny: need to be any
function LazyShell<T extends React.ComponentType<any>>({
	LazyComponent,
	fallback,
	componentProps,
}: LazyShellProps<T>) {
	return (
		<Suspense fallback={fallback}>
			<LazyComponent {...componentProps} />
		</Suspense>
	);
}

export async function retryImport<T>(
	importFn: () => Promise<T>,
	retries = 2,
	delay = 1000,
): Promise<T> {
	return importFn().catch(async (err) => {
		if (retries <= 0) throw err;

		return new Promise<T>((resolve) => setTimeout(resolve, delay)).then(() =>
			retryImport(importFn, retries - 1, delay * 1.5),
		);
	});
}

// biome-ignore lint/suspicious/noExplicitAny: React ComponentType generic constraint requires any for variance
export function lazyLoad<T extends React.ComponentType<any>>(
	loader: () => Promise<T | { default: T }>,
	options: LazyOptions = {},
) {
	const {
		fallback = null,
		retries = 2,
		retryDelay = 1000,
		name = "Component",
	} = options;

	const factory = () =>
		retryImport(loader, retries, retryDelay).then((resolved) => {
			if (typeof resolved === "function") {
				return { default: resolved };
			}
			return resolved;
		});

	const LazyComponent = lazy(factory);

	const wrapped = (props: React.ComponentProps<T>) => (
		<LazyShell
			LazyComponent={
				// biome-ignore lint/suspicious/noExplicitAny: React ComponentType generic constraint requires any for variance
				LazyComponent as React.LazyExoticComponent<React.ComponentType<any>>
			}
			fallback={fallback}
			componentProps={props as never}
		/>
	);

	wrapped.displayName = `Lazy(${name})`;
	wrapped.preload = () => {
		void factory().catch(() => undefined);
	};

	return wrapped;
}
