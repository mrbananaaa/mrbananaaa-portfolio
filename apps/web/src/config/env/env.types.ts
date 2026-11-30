export interface AppEnv {
	NODE_ENV: "production" | "development" | "test";
	PORT: number;
	HOST: string;

	PAYLOAD_UPSTREAM_URL: string;
	PUBLIC_UPSTREAM_URL: string;
}

export interface SharedEnv {
	NODE_ENV: "production" | "development" | "test";
	PAYLOAD_UPSTREAM_URL: string;
}

export interface ServerEnv extends SharedEnv {
	PORT: number;
	HOST: string;
	UPSTREAM_DEV_URL: string;
}

export interface ClientEnv extends SharedEnv {
	VITE_UPSTREAM_URL: string;
	VITE_SITE_URL: string;
}
