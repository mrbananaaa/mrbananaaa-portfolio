export const ALLOWED_DEV_ORIGINS = [
	"192.168.100.100",
	"100.83.4.39",
	"dev.banana.com",
];

export const DEV_WORDS =
	"This time it's from the docker damn, the HMR Worked btw, and it still worked, both the landing and cms got reloaded whenever this package changes, even after this bullshits it's still gewd";

export function devOrigin(...additionalOrigin: string[]) {
	return [
		"192.168.100.100",
		"100.83.4.39",
		"dev.banana.com",
		...additionalOrigin,
	];
}
